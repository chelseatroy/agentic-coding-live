const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');
const os = require('os');
const { spawnSync } = require('child_process');

// Verify loop for agent-tools/scripts/render-slides.js, which feeds the glance
// review (agent-tools/processes/glance_review.md). For each slide it writes two
// screenshots with deck chrome and notes hidden:
//   <id>-full.png   what the audience sees
//   <id>-shapes.png the same slide with all text (HTML and SVG) made invisible
// plus a manifest.json listing the rendered slides in deck order.

const repoRoot = path.resolve(__dirname, '..');
const renderScript = path.join(repoRoot, 'agent-tools/scripts/render-slides.js');
const fixture = path.join(repoRoot, 'tests/fixtures/deck-fixture-render');

function runRender(args) {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'render-slides-'));
  const result = spawnSync('node', [renderScript, fixture, outDir, ...args], { encoding: 'utf8' });
  return { ...result, outDir };
}

// Counts the distinct colors in a PNG by drawing it onto a canvas in the
// browser. A blank slide has exactly one color.
async function distinctColors(page, pngPath) {
  const dataUrl = 'data:image/png;base64,' + fs.readFileSync(pngPath).toString('base64');
  return page.evaluate(async (src) => {
    const img = new Image();
    img.src = src;
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const data = ctx.getImageData(0, 0, img.width, img.height).data;
    const colors = new Set();
    for (let i = 0; i < data.length; i += 4) {
      colors.add((data[i] << 16) | (data[i + 1] << 8) | data[i + 2]);
      if (colors.size > 1) break;
    }
    return colors.size;
  }, dataUrl);
}

test.describe('rendering every slide', () => {
  let result;

  test.beforeAll(() => {
    result = runRender([]);
  });

  test('exits successfully', () => {
    expect(result.stderr).toBe('');
    expect(result.status).toBe(0);
  });

  test('writes a full and a shapes screenshot for each slide, and a manifest in deck order', () => {
    const files = fs.readdirSync(result.outDir).sort();
    expect(files).toEqual([
      'manifest.json',
      's-shape-full.png', 's-shape-shapes.png',
      's-svg-text-full.png', 's-svg-text-shapes.png',
      's-text-full.png', 's-text-shapes.png',
    ]);
    const manifest = JSON.parse(fs.readFileSync(path.join(result.outDir, 'manifest.json'), 'utf8'));
    expect(manifest.slides.map((s) => s.id)).toEqual(['s-text', 's-svg-text', 's-shape']);
    expect(manifest.slides.map((s) => s.number)).toEqual([1, 2, 3]);
  });

  test('the full screenshot shows the text', async ({ page }) => {
    expect(await distinctColors(page, path.join(result.outDir, 's-text-full.png'))).toBeGreaterThan(1);
    expect(await distinctColors(page, path.join(result.outDir, 's-svg-text-full.png'))).toBeGreaterThan(1);
  });

  test('the shapes screenshot hides HTML text, SVG text, notes, and deck chrome', async ({ page }) => {
    expect(await distinctColors(page, path.join(result.outDir, 's-text-shapes.png'))).toBe(1);
    expect(await distinctColors(page, path.join(result.outDir, 's-svg-text-shapes.png'))).toBe(1);
  });

  test('the shapes screenshot keeps non-text marks', async ({ page }) => {
    expect(await distinctColors(page, path.join(result.outDir, 's-shape-shapes.png'))).toBeGreaterThan(1);
  });
});

test('--slides renders only the named slides', () => {
  const result = runRender(['--slides', 's-shape,s-text']);
  expect(result.status).toBe(0);
  const files = fs.readdirSync(result.outDir).sort();
  expect(files).toEqual([
    'manifest.json',
    's-shape-full.png', 's-shape-shapes.png',
    's-text-full.png', 's-text-shapes.png',
  ]);
  const manifest = JSON.parse(fs.readFileSync(path.join(result.outDir, 'manifest.json'), 'utf8'));
  expect(manifest.slides.map((s) => s.id)).toEqual(['s-text', 's-shape']);
  expect(manifest.slides.map((s) => s.number)).toEqual([1, 3]);
});

test('an unknown slide id fails with a message naming it', () => {
  const result = runRender(['--slides', 's-nope']);
  expect(result.status).not.toBe(0);
  expect(result.stderr).toContain('s-nope');
});

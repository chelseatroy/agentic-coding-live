#!/usr/bin/env node
// Renders a deck's slides to screenshots for the glance review
// (agent-tools/processes/glance_review.md). For each slide it writes:
//   <id>-full.png    the slide as the audience sees it
//   <id>-shapes.png  the same slide with all HTML and SVG text made invisible,
//                    so only shape, color, size and position remain
// and a manifest.json listing the rendered slides ({ id, number }) in deck
// order. Deck chrome (nav, timer) and speaker notes never appear.
//
// Text baked into raster images (<img>) is not hidden.
//
// Usage: node agent-tools/scripts/render-slides.js <deckDir> <outDir> [--slides id1,id2]

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('@playwright/test');

const VIEWPORT = { width: 1280, height: 720 };

const HIDE_CHROME_CSS = `
  #nav, #slide-time, #notes-panel { display: none !important; }
`;

const HIDE_TEXT_CSS = `
  * { color: transparent !important; text-shadow: none !important;
      caret-color: transparent !important; text-decoration-color: transparent !important; }
  svg text, svg tspan, svg textPath { fill: transparent !important; stroke: transparent !important; }
`;

function parseArgs(argv) {
  const [deckDir, outDir, ...rest] = argv;
  if (!deckDir || !outDir) {
    throw new Error('Usage: node agent-tools/scripts/render-slides.js <deckDir> <outDir> [--slides id1,id2]');
  }
  let only = null;
  for (let i = 0; i < rest.length; i++) {
    if (rest[i] === '--slides') only = (rest[++i] || '').split(',').map((s) => s.trim()).filter(Boolean);
    else throw new Error(`Unknown argument: ${rest[i]}`);
  }
  return { deckDir, outDir, only };
}

async function main() {
  const { deckDir, outDir, only } = parseArgs(process.argv.slice(2));
  const indexPath = path.resolve(deckDir, 'index.html');
  if (!fs.existsSync(indexPath)) throw new Error(`No index.html in ${deckDir}`);

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: VIEWPORT });
    await page.goto(pathToFileURL(indexPath).href);
    await page.waitForFunction(() => typeof goTo === 'function');
    await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({ content: HIDE_CHROME_CSS });

    const ids = await page.$$eval('.slide', (els) => els.map((el) => el.id));
    const selected = ids
      .map((id, i) => ({ id, number: i + 1 }))
      .filter((s) => !only || only.includes(s.id));
    const missing = (only || []).filter((id) => !ids.includes(id));
    if (missing.length) throw new Error(`Slide id(s) not found in deck: ${missing.join(', ')}`);
    const unnamed = selected.filter((s) => !s.id);
    if (unnamed.length) throw new Error(`Slide(s) without an id: ${unnamed.map((s) => s.number).join(', ')}`);

    fs.mkdirSync(outDir, { recursive: true });
    for (const slide of selected) {
      await page.evaluate((n) => goTo(n), slide.number - 1);
      await page.screenshot({ path: path.join(outDir, `${slide.id}-full.png`) });
      const hideText = await page.addStyleTag({ content: HIDE_TEXT_CSS });
      await page.screenshot({ path: path.join(outDir, `${slide.id}-shapes.png`) });
      await hideText.evaluate((el) => el.remove());
    }

    fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify({ deck: deckDir, slides: selected }, null, 2) + '\n');
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});

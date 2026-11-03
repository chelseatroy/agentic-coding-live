const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');
const os = require('os');
const { spawnSync } = require('child_process');

// Verify loop for the per-slide word budget in build.js. The build counts
// only words the audience can see on each slide (not notes, script, style,
// comments, or attributes; SVG <text> labels do count). Slides over 15 words
// get a warning on stderr naming the slide, but the build still exits 0 and
// writes its output. data-words="ok" opts a slide out.

const repoRoot = path.resolve(__dirname, '..');
const buildScript = path.join(repoRoot, 'build.js');
const budgetFixture = path.join(repoRoot, 'tests/fixtures/deck-fixture-word-budget');
const quietFixture = path.join(repoRoot, 'tests/fixtures/deck-fixture-a');

function runBuild(deckDir, name) {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'deck-words-'));
  const out = path.join(outDir, name);
  const result = spawnSync('node', [buildScript, deckDir, out], { encoding: 'utf8' });
  return { ...result, out };
}

// Each warning line looks like:
//   Word budget: slide s-over ("Too many words here") has 16 words (budget 15)
function parseWarnings(stderr) {
  const warnings = {};
  for (const line of stderr.split('\n')) {
    const m = line.match(/Word budget: slide (\S+) .*has (\d+) words \(budget (\d+)\)/);
    if (m) warnings[m[1]] = { count: Number(m[2]), budget: Number(m[3]), line };
  }
  return warnings;
}

test.describe('word budget on the fixture deck', () => {
  let result;

  test.beforeAll(() => {
    result = runBuild(budgetFixture, 'word-budget.html');
  });

  test('build succeeds and writes output despite over-budget slides', () => {
    expect(result.status).toBe(0);
    expect(fs.existsSync(result.out)).toBe(true);
  });

  test('warning names the over-budget slide, its heading, its count, and the budget', () => {
    const warnings = parseWarnings(result.stderr);
    expect(warnings['s-over']).toBeDefined();
    expect(warnings['s-over'].line).toContain('Too many words here');
    expect(warnings['s-over'].count).toBe(16);
    expect(warnings['s-over'].budget).toBe(15);
  });

  test('warns for exactly the over-budget slides and no others', () => {
    // Not flagged: s-under (8), s-at-limit (15), s-opted-out (data-words="ok"),
    // s-hidden-text (5 visible), s-entities (12; symbols are not words).
    const flagged = Object.keys(parseWarnings(result.stderr)).sort();
    expect(flagged).toEqual(['s-nested', 's-over', 's-svg']);
  });

  test('counts words across nested markup and SVG labels correctly', () => {
    const warnings = parseWarnings(result.stderr);
    expect(warnings['s-nested']?.count).toBe(20);
    expect(warnings['s-svg']?.count).toBe(18);
  });
});

test.describe('word budget stays quiet on clean decks', () => {
  test('a deck with no wordy slides builds with no warnings', () => {
    const result = runBuild(quietFixture, 'quiet.html');
    expect(result.status).toBe(0);
    expect(result.stderr).toBe('');
  });
});

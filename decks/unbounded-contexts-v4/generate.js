// Generates decks/unbounded-contexts-v4/index.html from brief.md (s3, s3b, s4, s5).
// Speaker notes are copied from decks/unbounded-contexts/index.html.
// Usage: node decks/unbounded-contexts-v4/generate.js
const fs = require('fs');
const path = require('path');
const repo = path.resolve(__dirname, '../..');
const orig = fs.readFileSync(path.join(repo, 'decks/unbounded-contexts/index.html'), 'utf8');

function notesOf(id) {
  const start = orig.indexOf(`id="${id}"`);
  const m = orig.slice(start).match(/<aside class="notes">([\s\S]*?)<\/aside>/);
  return m[1];
}
const r = (n) => Math.round(n * 10) / 10;
const txt = (x, y, s, cls, size, anchor = 'middle', weight = 400, extra = '') =>
  `<text x="${r(x)}" y="${r(y)}" font-size="${size}" class="${cls}" text-anchor="${anchor}" font-weight="${weight}"${extra}>${s}</text>`;
const rect = (x, y, w, h, cls, rx = 4, extra = '') =>
  `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="${rx}" class="${cls}"${extra}/>`;
const line = (x1, y1, x2, y2, cls, extra = '') =>
  `<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" class="${cls}"${extra}/>`;
const defs = (id) => `<defs><marker id="ah-${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="k"/></marker></defs>`;
const check = (x, y, s = 1) => `<path d="M${r(x - 9 * s)},${r(y)} L${r(x - 3 * s)},${r(y + 7 * s)} L${r(x + 9 * s)},${r(y - 8 * s)}" class="mark"/>`;
const cross = (x, y, s = 1) => `<path d="M${r(x - 10 * s)},${r(y - 10 * s)} L${r(x + 10 * s)},${r(y + 10 * s)} M${r(x + 10 * s)},${r(y - 10 * s)} L${r(x - 10 * s)},${r(y + 10 * s)}" class="mark"/>`;

// ─── s3 / s3b: the Customer matrix ───────────────────────────
const contexts = [
  { name: 'Sales', cls: 'c1', fields: ['lead score', 'pipeline stage', 'potential value', 'contact history', 'conversion probability'] },
  { name: 'Shipping', cls: 'c3', fields: ['shipping address', 'order history', 'delivery preferences', 'return history'] },
  { name: 'Billing', cls: 'c6', fields: ['payment method', 'invoice history', 'credit status', 'tax ID'] },
];
function matrix(id, withShared) {
  const colX = [360, 490, 620], colW = 120, sharedX = 790, sharedW = 150;
  const headY = 62, headH = 40, rowH = 24, pitch = 29, groupGap = 10;
  const hatch = (cls) => `<pattern id="hatch-${cls}-${id}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#ffffff"/><rect width="2.5" height="7" class="${cls}"/></pattern>`;
  const parts = [defs(id).replace('</defs>', contexts.map((c) => hatch(c.cls)).join('') + '</defs>')];
  const custX = 540;
  // one bracket spanning the three context headers: "Customer" covers all three
  parts.push(txt(custX, 32, 'Customer', 't', 26, 'middle', 700));
  parts.push(`<path d="M${colX[0]},${headY - 4} L${colX[0]},${headY - 14} L${colX[2] + colW},${headY - 14} L${colX[2] + colW},${headY - 4}" class="bracketq"/>`);
  contexts.forEach((c, i) => {
    parts.push(rect(colX[i], headY, colW, headH, c.cls, 6));
    parts.push(txt(colX[i] + colW / 2, headY + 27, c.name, 'w', 19, 'middle', 700));
  });
  let y = headY + headH + 12;
  const rowYs = [];
  contexts.forEach((c, gi) => {
    c.fields.forEach((f) => {
      parts.push(txt(colX[0] - 16, y + 18, f, 't', 17, 'end', 500));
      // filled = this context's Customer has the field; outline only = it doesn't exist here
      contexts.forEach((_, ci) => parts.push(ci === gi
        ? rect(colX[ci], y, colW, rowH, c.cls, 3)
        : rect(colX[ci] + 1, y + 1, colW - 2, rowH - 2, 'empty', 3)));
      rowYs.push({ y, gi });
      y += pitch;
    });
    y += groupGap;
  });
  if (withShared) {
    // Every context now carries every field. Solid = fields it uses;
    // hatched in its hue = fields it carries but doesn't need (the bloat).
    const top = headY, bottom = rowYs[rowYs.length - 1].y + rowH;
    const subGap = 6, subW = (sharedW - 2 * subGap) / 3;
    parts.push(rect(sharedX, headY, sharedW, headH, 'g', 6));
    parts.push(txt(sharedX + sharedW / 2, headY - 10, 'one shared', 't', 17, 'middle', 700));
    parts.push(txt(sharedX + sharedW / 2, headY + 27, 'Customer', 't', 19, 'middle', 700));
    rowYs.forEach(({ y: ry, gi }) => contexts.forEach((c, ci) => {
      const sx = sharedX + ci * (subW + subGap);
      parts.push(ci === gi
        ? rect(sx, ry, subW, rowH, c.cls, 3)
        : rect(sx, ry, subW, rowH, 'hatched', 3, ` fill="url(#hatch-${c.cls}-${id})"`));
    }));
    parts.push(rect(sharedX - 8, top - 30, sharedW + 16, bottom - top + 38, 'outline', 10));
  }
  return { svg: parts.join(''), height: y + 4 };
}

// ─── s4: two lanes ───────────────────────────────────────────
function lanes() {
  const p = [defs('s4')];
  // time axis (conceptual: no numbers)
  p.push(line(170, 462, 950, 462, 'axis', ' marker-end="url(#ah-s4)"'));
  p.push(txt(950, 488, 'time', 'tm', 17, 'end'));
  // acknowledged lane
  p.push(txt(40, 70, 'acknowledged', 't', 22, 'start', 700));
  p.push(txt(95, 147, 'Customer', 't', 18, 'middle', 700));
  p.push(`<path d="M160,122 L250,122 C300,122 310,138 360,138 L470,138" class="track t1"/>`);
  p.push(`<path d="M160,166 L250,166 C300,166 310,150 360,150 L470,150" class="track t6"/>`);
  // translation step: one ink node joining both tracks
  p.push(rect(241, 110, 18, 68, 'node', 9));
  p.push(txt(268, 104, 'which Customer?', 't', 17, 'start', 600));
  p.push(txt(160, 108, 'Sales', 'c1t', 15, 'start', 700));
  p.push(txt(160, 194, 'Billing', 'c6t', 15, 'start', 700));
  p.push(check(500, 144, 1.3));
  // both lanes share the one time axis: guides drop from each lane's end to it
  p.push(line(500, 176, 500, 462, 'guide'));
  p.push(line(920, 352, 920, 380, 'guide'));
  p.push(line(920, 432, 920, 462, 'guide'));
  // unacknowledged lane: tracks start together and drift apart
  p.push(txt(40, 262, 'unacknowledged', 't', 22, 'start', 700));
  p.push(txt(95, 334, 'Customer', 't', 18, 'middle', 700));
  const x0 = 160, x1 = 880;
  const blue = (x) => 324 - ((x - x0) / (x1 - x0)) * 44;
  const red = (x) => 336 + ((x - x0) / (x1 - x0)) * 44;
  p.push(`<path d="M${x0},${blue(x0)} L${x1},${r(blue(x1))}" class="track t1"/>`);
  p.push(`<path d="M${x0},${red(x0)} L${x1},${r(red(x1))}" class="track t6"/>`);
  p.push(txt(160, 306, 'Sales', 'c1t', 15, 'start', 700));
  p.push(txt(160, 364, 'Billing', 'c6t', 15, 'start', 700));
  [300, 460, 620, 780].forEach((x) => {
    p.push(check(x, blue(x) - 24));
    p.push(check(x, red(x) + 26));
  });
  p.push(cross(920, 330, 1.6));
  p.push(txt(920, 400, 'silently', 't', 18, 'middle', 700));
  p.push(txt(920, 422, 'wrong', 't', 18, 'middle', 700));
  return p.join('');
}

// ─── s5: one unbounded conversation ──────────────────────────
function conversation() {
  const runs = [
    { from: 1, to: 5, label: 'debug', cls: 'c5' },
    { from: 6, to: 11, label: 'architecture', cls: 'c2' },
    { from: 12, to: 18, label: 'tests', cls: 'c4' },
    { from: 19, to: 19, label: 'other file', cls: 'c7' },
  ];
  const p = [defs('s5')];
  const bx = 330, bw = 300, by = 6, barH = 12, pitch = 19, top = by + 20;
  const barY = (n) => top + (n - 1) * pitch;
  const barX = (n) => (n % 2 === 1 ? bx + 22 : bx + 78); // you on the left, LLM on the right
  const inputY = barY(20) + barH + 20;
  p.push(rect(bx, by, bw, inputY + 56 + 14 - by, 'unbounded', 14));
  runs.forEach((run) => {
    for (let n = run.from; n <= run.to; n++) p.push(rect(barX(n), barY(n), 200, barH, run.cls, 6));
    const y1 = barY(run.from), y2 = barY(run.to) + barH;
    const range = run.from === run.to ? `${run.from}` : `${run.from}–${run.to}`;
    p.push(`<text x="${bx + bw + 22}" y="${r((y1 + y2) / 2 + 7)}" font-size="20" class="t" font-weight="600">` +
      `<tspan class="tm" font-weight="400">${range}</tspan> ${run.label}</text>`);
    // no vocabulary was set when this topic started: an empty, dashed marker
    p.push(`<circle cx="${bx - 22}" cy="${r(y1 + barH / 2)}" r="8" class="noterms"/>`);
  });
  p.push(txt(bx - 40, barY(1) + barH / 2 + 6, 'no terms set', 'tm', 16, 'end'));
  // message 20: the next one goes into the same box
  p.push(rect(barX(19), barY(20), 200, barH, 'ghost', 6));
  // input box with the cursor: the largest ink mark
  p.push(rect(bx + 22, inputY, bw - 44, 56, 'inputbox', 10));
  p.push(rect(bx + 40, inputY + 12, 5, 32, 'k blink', 1));
  // tests (12–18) go back to the function from debug (1–5)
  const yd = (barY(1) + barY(5) + barH) / 2, yt = (barY(12) + barY(18) + barH) / 2;
  p.push(`<path d="M${bx - 8},${r(yd)} C${bx - 130},${r(yd)} ${bx - 130},${r(yt)} ${bx - 8},${r(yt)}" class="bracketk" marker-start="url(#ah-s5)"/>`);
  p.push(txt(bx - 112, (yd + yt) / 2 - 4, 'same', 'tm', 16, 'end'));
  p.push(txt(bx - 112, (yd + yt) / 2 + 16, 'function', 'tm', 16, 'end'));
  return p.join('');
}

const s3notes = notesOf('s3');
const splitAt = s3notes.indexOf('Domain-driven design');
const paraStart = s3notes.lastIndexOf('\n', splitAt);
const s3a = s3notes.slice(0, paraStart).replace(/\s+$/, '') + '\n  ';
const s3b = '\n    ' + s3notes.slice(paraStart).trimStart();

const m3 = matrix('s3', false), m3b = matrix('s3b', true);
const vb = Math.ceil(Math.max(m3.height, m3b.height));

const slide = (id, label, aria, svg, viewBox, notes, active = false) => `
<div class="slide${active ? ' active' : ''}" id="${id}">
  <div class="section-label">${label}</div>
  <div class="slide-body">
    <svg class="viz" viewBox="${viewBox}" role="img" aria-label="${aria}">${svg}</svg>
  </div>
  <aside class="notes">${notes}</aside>
</div>
`;

const head = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>The Curse of Unbounded Contexts (version 4: s3–s5)</title>
<link rel="stylesheet" href="theme.css">
<link rel="stylesheet" href="../../mechanics/mechanics.css">
<style>
/* Built from brief.md. Hue always means "which context". */
.section-label { color: var(--muted); }
.slide-body { align-items: center; }
svg.viz { width: 100%; max-height: 74vh; font-family: 'Segoe UI', system-ui, sans-serif; }

.c1 { fill: var(--ctx-1); } .c2 { fill: var(--ctx-2); } .c3 { fill: var(--ctx-3); }
.c4 { fill: var(--ctx-4); } .c5 { fill: var(--ctx-5); } .c6 { fill: var(--ctx-6); }
.mut { fill: var(--muted); }
.t { fill: var(--text); }
.tm { fill: var(--muted); }
.w { fill: #ffffff; }
.k { fill: var(--text); }
.g { fill: var(--quiet); }
.gl { fill: var(--quiet-light); }

.outline { fill: none; stroke: var(--text); stroke-width: 2.5; }
.unbounded { fill: var(--quiet-light); opacity: 0.6; }
.inputbox { fill: #ffffff; stroke: var(--text); stroke-width: 3; }
.lnq { stroke: var(--quiet); stroke-width: 2; }
.arr { stroke: var(--text); stroke-width: 2.5; }
.axis { stroke: var(--quiet); stroke-width: 2; }
.track { fill: none; stroke-width: 9; stroke-linecap: round; }
.track.t1 { stroke: var(--ctx-1); } .track.t6 { stroke: var(--ctx-6); }
.mark { fill: none; stroke: var(--text); stroke-width: 3.5; stroke-linecap: round; stroke-linejoin: round; }
.bracketk { fill: none; stroke: var(--text); stroke-width: 1.5; }
.c7 { fill: var(--ctx-7); }
.c1t { fill: var(--ctx-1); } .c6t { fill: var(--ctx-6); }
.empty { fill: none; stroke: var(--quiet); stroke-width: 1.5; }
.bracketq { fill: none; stroke: var(--quiet); stroke-width: 2; }
.node { fill: #ffffff; stroke: var(--text); stroke-width: 3; }
.guide { stroke: var(--quiet); stroke-width: 1.5; stroke-dasharray: 4 5; }
.noterms { fill: none; stroke: var(--muted); stroke-width: 2; stroke-dasharray: 4 3; }
.ghost { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 6 4; }

@keyframes blink { 50% { opacity: 0; } }
.blink { animation: blink 1.1s steps(1) infinite; }
@media print { svg.viz { max-height: none; } .blink { animation: none; } }
</style>
</head>
<body>
`;

const foot = `
<div id="slide-time"></div>

<div id="notes-panel">
  <div id="notes-controls">
    <button onclick="adjustNotesFontSize(-2)">A-</button>
    <button onclick="adjustNotesFontSize(2)">A+</button>
  </div>
  <div id="notes-content"></div>
</div>

<div id="nav">
  <button onclick="goTo(current-1)">← prev</button>
  <span id="counter">1 / 4</span>
  <button onclick="goTo(current+1)">next →</button>
  <button id="notes-btn" onclick="toggleNotes()" title="Toggle speaking notes (N)">notes [N]</button>
</div>

<script src="../../mechanics/mechanics.js" defer></script>
</body>
</html>
`;

const html = head +
  slide('s3', 'Setup', 'A matrix: 13 Customer fields down the side, Sales, Shipping and Billing across. Each context fills only its own block of rows; the other cells are empty outlines. No field is filled twice.', m3.svg, `0 0 1000 ${vb}`, s3a, true) +
  slide('s3b', 'Setup', 'The same matrix with a fourth column, one shared Customer, split into three narrow sub-columns: each context carries all 13 fields, solid where it uses them and hatched where it does not.', m3b.svg, `0 0 1000 ${vb}`, s3b) +
  slide('s4', 'Setup', 'Two lanes over time. Acknowledged: Sales and Billing tracks start apart, a which-Customer translation node joins them, and the lane ends early with a check. Unacknowledged: the tracks start together and slowly drift apart under repeated checks on both sides, ending much later in an X, silently wrong.', lanes(), '0 0 1000 500', notesOf('s4')) +
  slide('s5', 'The curse', 'One conversation with no outline: 19 messages in four colors, debug 1 to 5, architecture 6 to 11, tests 12 to 18, other file 19. Each topic starts with an empty dashed marker: no terms set. A dashed ghost message 20 sits above a text box with a blinking cursor. A bracket links the tests back to the debugged function.', conversation(), '0 0 1000 500', notesOf('s5')) +
  foot;

fs.writeFileSync(path.join(repo, 'decks/unbounded-contexts-v4/index.html'), html);
console.log('wrote index.html, s3 viewBox height', vb);

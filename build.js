#!/usr/bin/env node
// Inlines a deck's linked stylesheets, scripts, and local <img> sources
// (as base64 data URIs) into a single self-contained HTML file with no
// external references. Fails if a local image is missing. Warns (but still
// builds) for any slide with more than 15 audience-visible words; a slide
// opts out with data-words="ok".
//
// Usage: node build.js <deckDir> <outFile>

const fs = require('fs');
const path = require('path');

const IMAGE_MIME_TYPES = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

const WORD_BUDGET = 15;

const NAMED_ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, body) => {
    if (body[0] === '#') {
      const code = body[1].toLowerCase() === 'x'
        ? parseInt(body.slice(2), 16)
        : parseInt(body.slice(1), 10);
      return String.fromCodePoint(code);
    }
    // Other named entities (&rarr;, &mdash;, ...) are symbols, not words.
    return NAMED_ENTITIES[body.toLowerCase()] ?? '';
  });
}

// Text the audience sees: drops speaker notes and all markup, keeps text
// content (including SVG <text> labels) with tags treated as word breaks.
function visibleText(slideHtml) {
  return decodeEntities(
    slideHtml
      .replace(/<aside\b[^>]*\bclass=["'][^"']*\bnotes\b[^"']*["'][^>]*>[\s\S]*?<\/aside>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  );
}

function countWords(text) {
  return text.split(/\s+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

// Finds each top-level .slide div and returns { openTag, inner }. Comments,
// <script> and <style> are removed first so their contents can't be counted
// or confuse the div matching.
function findSlides(html) {
  const cleaned = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ');

  const slides = [];
  const openRe = /<div\b[^>]*\bclass=["']([^"']*)["'][^>]*>/gi;
  let match;
  while ((match = openRe.exec(cleaned))) {
    if (!match[1].split(/\s+/).includes('slide')) continue;
    const start = openRe.lastIndex;
    const divRe = /<\/?div\b[^>]*>/gi;
    divRe.lastIndex = start;
    let depth = 1;
    let tag;
    while (depth > 0 && (tag = divRe.exec(cleaned))) {
      depth += tag[0][1] === '/' ? -1 : 1;
    }
    const end = tag ? tag.index : cleaned.length;
    slides.push({ openTag: match[0], inner: cleaned.slice(start, end) });
    openRe.lastIndex = tag ? divRe.lastIndex : cleaned.length;
  }
  return slides;
}

function slideLabel(slide, index) {
  const idMatch = slide.openTag.match(/\bid=["']([^"']+)["']/i);
  const id = idMatch ? idMatch[1] : `#${index + 1}`;
  const headingMatch = slide.inner.match(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/i);
  const source = headingMatch ? headingMatch[1] : slide.inner;
  let snippet = visibleText(source).replace(/\s+/g, ' ').trim();
  if (snippet.length > 40) snippet = snippet.slice(0, 40).trimEnd() + '…';
  return `${id} ("${snippet}")`;
}

// Warns (never fails) for each slide with more visible words than the budget.
// A slide opts out with data-words="ok".
function checkWordBudget(html) {
  findSlides(html).forEach((slide, index) => {
    if (/\bdata-words=["']ok["']/i.test(slide.openTag)) return;
    const count = countWords(visibleText(slide.inner));
    if (count > WORD_BUDGET) {
      console.warn(
        `Word budget: slide ${slideLabel(slide, index)} has ${count} words (budget ${WORD_BUDGET})`
      );
    }
  });
}

function build(deckDir, outFile) {
  const indexPath = path.join(deckDir, 'index.html');
  let html = fs.readFileSync(indexPath, 'utf8');

  checkWordBudget(html);

  html = html.replace(
    /<link[^>]+rel=["']stylesheet["'][^>]*>/gi,
    (tag) => {
      const hrefMatch = tag.match(/href=["']([^"']+)["']/i);
      if (!hrefMatch) return tag;
      const cssPath = path.resolve(deckDir, hrefMatch[1]);
      const css = fs.readFileSync(cssPath, 'utf8');
      return `<style>\n${css}\n</style>`;
    }
  );

  html = html.replace(
    /<script[^>]+src=["']([^"']+)["'][^>]*><\/script>/gi,
    (tag, src) => {
      const jsPath = path.resolve(deckDir, src);
      const js = fs.readFileSync(jsPath, 'utf8');
      return `<script>\n${js}\n</script>`;
    }
  );

  html = html.replace(
    /(<img\b[^>]*?\bsrc=)(["'])([^"']+)\2/gi,
    (tag, prefix, quote, src) => {
      if (/^(data:|https?:|\/\/)/i.test(src)) return tag;
      const imgPath = path.resolve(deckDir, src);
      if (!fs.existsSync(imgPath)) {
        throw new Error(`Image not found: ${src} (resolved to ${imgPath})`);
      }
      const mime = IMAGE_MIME_TYPES[path.extname(imgPath).toLowerCase()];
      if (!mime) {
        throw new Error(`Unsupported image type: ${src}`);
      }
      const data = fs.readFileSync(imgPath).toString('base64');
      return `${prefix}${quote}data:${mime};base64,${data}${quote}`;
    }
  );

  fs.mkdirSync(path.dirname(path.resolve(outFile)), { recursive: true });
  fs.writeFileSync(outFile, html, 'utf8');
}

function main() {
  const [, , deckDir, outFile] = process.argv;
  if (!deckDir || !outFile) {
    console.error('Usage: node build.js <deckDir> <outFile>');
    process.exit(1);
  }
  build(deckDir, outFile);
}

main();

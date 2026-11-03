# Plan: Making generated slides visual, not wordy

Status (end of session five, 2026-11-03):
- **Part 1 (word budget): done**, commit 7840dbe.
- **Part 2 (visual building blocks): not done.** Carried forward to December.
- **Part 3 (brief before building): done.** `agent-tools/processes/making_slides.md`
  (first draft) was used to write `decks/unbounded-contexts-instructive/brief.md`
  and build that deck. The `CLAUDE.md` pointer was added; the template
  `brief.md` stub was not.
- **Part 4 (screenshot critique): dropped** (Chelsea, 2026-11-03). See the
  note under Part 4 below.
- **Outcome:** the group agreed that the visual and instructive decks still
  lack the nuance and information density wanted. Next steps are in the
  December item of `2026-09-01-slide-deck-generalization-plan.md`.
Follows: the "Session five" item in `2026-09-01-slide-deck-generalization-plan.md`
Decision recorded: 2026-11-02 (brainstorm the day before session five)

## The problem (Chelsea, 2026-10-06)

Building and presenting decks works well. But when Claude writes the slides, they
come out wordy. Chelsea wants slides that are clear visualizations: they represent
a concept accurately and help people understand it through color, shape, size and
juxtaposition.

## Why it happens

When Claude starts a deck, all it has to work from is the template (a section label
plus an `h2`). The only patterns it can copy from the existing deck are text boxes:
`slide-body`, `tip-box`, `bullets`, `detect-box`. `decks/unbounded-contexts` has
about 49 `<li>` and 11 `<svg>`. Text is the easiest path, so that's what Claude
writes.

## Chosen approach: three parts that support each other

Options considered on 2026-11-02: (1) word budget, (2) visual building blocks,
(3) brief before building, (4) screenshot self-critique, (5) examples plus a
guidance doc. **Chosen: 1 + 2 + 3.** 4 is a stretch goal. 5 isn't done on its own
because guidance alone gets ignored, though parts of it show up inside 2 and 3.

### Part 1: word budget, a warning only (Chelsea's call, 2026-11-02)

- `build.js` counts the words visible on each slide. It excludes `aside.notes`,
  `<script>`, `<style>` and markup.
- If a slide is over budget (default **15 words**), the build prints a warning
  naming the slide (its id plus a snippet of its heading) and the word count.
- **The build still succeeds** and writes the output file, so it exits 0. It never
  blocks.
- Per-slide opt-out for slides that are deliberately text-heavy (quotes, the
  existing `text-heavy` slide): an attribute such as `data-words="ok"` silences the
  warning. *Exact attribute name still to decide.*

#### Part 1 detail (2026-11-03, session five)

**Counting rule (Chelsea, 2026-11-03):** count only the words the audience can see
on the slide itself. So `aside.notes`, `<script>`, `<style>`, HTML comments and
attribute text (`alt`, `title`) are excluded. SVG `<text>` labels *are* visible to
the audience, so they count. That means slide 4 of `decks/unbounded-contexts`
(55 words) will warn. It can opt out, or we can treat the warning as a prompt to
rethink the slide.

- A word is a whitespace-separated token with at least one letter or digit, counted
  after stripping tags and decoding entities (`&rarr;` and `—` don't count).
- Budget is 15. 16 or more warns.
- Opt-out: `data-words="ok"` on the `.slide` div. Per-slide numbers are deferred.
- Warning goes to stderr, one line per slide, and the build exits 0 and writes output:
  `Word budget: slide s-over ("Too many words…") has 16 words (budget 15)`

**Fixture `tests/fixtures/deck-fixture-word-budget/index.html`:**

| Slide | Content | Expected |
|---|---|---|
| `s-under` | 8 words | no warning |
| `s-at-limit` | exactly 15 words | no warning (boundary) |
| `s-over` | 16 words, `h2` "Too many words here…" | warning, count 16 |
| `s-opted-out` | ~30-word quote, `data-words="ok"` | no warning |
| `s-hidden-text` | ~5 visible words, plus a long aside, inline script, style, comment, wordy alt/title | no warning |
| `s-nested` | 20 words across nested div/ul/li/span | warning, count 20 (slide boundaries) |
| `s-svg` | 6 body words + 12 words of SVG `<text>` | warning, count 18 |
| `s-entities` | 12 words plus `&rarr;`, `&mdash;`, `&amp;` | no warning |

**Tests `tests/build-word-budget.spec.js`:**

1. The build exits 0 and writes output despite over-budget slides.
2. The warning names `s-over`, its heading snippet, 16, and budget 15.
3. The flagged set is exactly `{s-over, s-nested, s-svg}`.
4. Counts are correct for `s-nested` (20) and `s-svg` (18).
5. The built file opens in Playwright, has 8 slides, and navigation reaches the last one.
6. `deck-fixture-a` builds with empty stderr.
7. `decks/unbounded-contexts` still exits 0. No assertion on which slides are flagged
   (that's the live beat).

Expected red: tests 2–4 fail (no warnings yet). Tests 1 and 5–7 already pass as
regression guards.
- Verify loop: a fixture deck with one slide over budget, one under, and one opted
  out. The test asserts the warning text, that it appears only for the right slide,
  and that the output file was still written. Live beat: run it against
  `decks/unbounded-contexts` and look at which slides get flagged.

### Part 2: visual building blocks in `mechanics/`

- A small set of reusable layouts, styled only through the theme's CSS custom
  properties, so they recolor with each deck. Proposed starting set (*to trim or
  extend with Chelsea*):
  - **compare**: two things side by side, with the difference made visible
  - **flow**: steps or stages joined by arrows
  - **scale**: size stands for quantity (bars or circles in proportion)
  - **overlap**: Venn-style shared and unshared regions
- Each block takes a handful of words as labels, not sentences.
- The template gets one commented example of each, so Claude sees visual patterns
  right next to the text ones.
- Verify loop: a fixture deck that uses each block. Tests check that it renders,
  picks up theme colors, and that sizes for the "scale" block are in the right
  proportions.

### Part 3: brief before building (a process, not code)

- Before writing slide HTML, Claude writes a per-deck `brief.md`. For each slide it
  covers: **the one claim**, and **the visual encoding** (what color, size, shape or
  position stands for). Example: "size = number of tokens; color = who wrote it."
- Chelsea approves the brief, then Claude builds the slides from it.
- Lives in a new `agent-tools/processes/making_slides.md`, pointed to from
  `CLAUDE.md`. It also covers: words go in the notes, one idea per slide, and the
  word budget warning is a prompt to rethink the slide, not just trim it.
- The deck template gets a `brief.md` stub.

### Stretch (Part 4): Claude looks at what it built

Playwright screenshots each built slide. Claude critiques the screenshots against
the brief ("does the visual show the claim without reading?") and revises.

**Dropped 2026-11-03, not carried to December.** Screenshot review does catch
rendering bugs: in session five it found missing arrowheads, an overlapping
label, and crossing leader lines. But it's weak as a quality judge. The same
model grades its own work and shares its blind spots, and research on LLM
self-correction without outside feedback is mixed at best. In session five,
the screenshot review didn't flag the density problem the group saw right
away. Quality signals have to come from outside the model: reference slides,
density targets in the brief, or Chelsea's written critique.

## Suggested session order

1. Word budget: red then green, then run it on the real deck (the reveal beat).
2. One or two building blocks: rebuild a flagged slide with them.
3. Process doc plus brief: try it on a new mini-deck.
4. Stretch: screenshot critique.

## Open questions

- Opt-out attribute name (`data-words="ok"`?), and whether to allow a per-slide
  number (`data-words="30"`).
- Is 15 the right default? It could live in `theme.css` or a per-deck setting
  instead of being hardcoded.
- Which building blocks come first?
- *Resolved 2026-11-03: yes, SVG labels count, because the audience can see them.*
  Do SVG `<text>` labels count toward the budget? Measured 2026-11-02: slide 4
  of `decks/unbounded-contexts` is 55 words with them and 15 without, so
  counting them flags the deck's most visual slide.

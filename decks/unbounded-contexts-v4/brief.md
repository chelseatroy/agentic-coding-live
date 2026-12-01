# Brief: The Curse of Unbounded Contexts, version 4 (slides s3–s5)

Status: **approved 2026-12-01**: just these four slides, as an example. s3b
and the two-lane s4 were built as drafted.
Process: `agent-tools/processes/making_slides.md` (including the 2026-12-01
additions), then a glance review via `agent-tools/processes/glance_review.md`.
Scope: slides **s3, s4, s5** only, rebuilt from scratch. This deck folder
holds just these slides (plus s3b, see below). Speaker notes are copied from
`decks/unbounded-contexts/index.html`. s3's notes are split across s3 and s3b.

## What version 3 got wrong on these slides

Rendered with `render-slides.js` and looked at with the text hidden:

- **s3** shows three colored boxes with two empty rows each. The text-hidden
  picture says "three equal things", not "three things that don't overlap". It
  also uses only 6 of the 13 fields the notes name, so it's thinner than the
  original.
- **s4**'s 2×2 shows "one cell out of four is dark", but nothing about *why*
  unacknowledged ambiguity is expensive: that both sides stay confident while
  the data quietly goes wrong.
- **s5**'s bar counts are invented (5/5/4/4). The notes give real ranges: msgs
  1–5, 6, 7–11, 12–18, 19.

## Color key (whole deck)

Hue always means **which context** (a domain or a topic). The theme carries
over from version 3 (Okabe–Ito, colorblind-safe). This deck has no dark theme
yet, so rule 8's dark-value check doesn't apply until one is added.

| Meaning | Property | Used on |
|---|---|---|
| Sales context | `--ctx-1` (blue) | s3, s3b, s4 |
| Shipping context | `--ctx-3` (green) | s3, s3b |
| Billing context | `--ctx-6` (vermillion) | s3, s3b, s4 |
| Topic: debug a function | `--ctx-5` (sky blue) | s5 |
| Topic: architecture | `--ctx-2` (orange) | s5 |
| Topic: tests | `--ctx-4` (pink) | s5 |
| Topic: other file | `--ctx-7` (olive, Paul Tol) | s5 |
| Not the point / empty cell / frame | `--quiet`, `--quiet-light` | all |
| ✓ holds / ✗ broken, outlines (boundaries) | `--text` (ink) | all |

s5's topics use hues that s3–s4 don't, so no hue means two things anywhere in
these slides. Six Okabe–Ito hues aren't enough for seven contexts, so the
fourth s5 topic gets olive from Paul Tol's colorblind-safe set (round 1
changed it from slate, which read as a status instead of a topic).

## Slides

Each slide lists **Claim**, **Encoding**, **Highlight**, **Sequence**, plus
two fields for the glance review:
- **Glance target:** what the text-hidden screenshot should say on its own.
- **Dig-in hooks:** the questions about the data we hope a viewer asks. These
  are what Pass B looks for as "invites digging in".

### s3: Same word. Three different models.
- **Claim:** "Customer" names three models whose fields don't overlap at all.
- **Encoding:** a matrix, like the reference tool-evaluation grid.
  - **Columns** = context: Sales, Shipping, Billing (hue, column header).
  - **Rows** = every field the notes name, grouped by context: lead score,
    pipeline stage, potential value, contact history, conversion probability
    / shipping address, order history, delivery preferences, return history
    / payment method, invoice history, credit status, tax ID (13 rows).
  - **Filled cell** (context hue) = this context's Customer has this field.
    **Empty cell** (`--quiet-light`) = it doesn't.
  - "Customer" sits once above all three columns, joined to each.
- **Highlight:** the empty cells around three solid blocks. Together they
  form a staircase with no row filled twice.
- **Second layer (detail for people who lean in):** three rows end in
  "history" (contact, order, invoice), so the same-word problem shows up again
  one level down. Row labels stay neutral ink; no extra highlight.
- **Sequence:** step 1 of 2 (map: the Customer matrix).
- **Glance target:** three colored blocks that never share a row: three
  separate things.
- **Dig-in hooks:** "Is there *any* field they share?" "What happens if you
  merge them?" (answered by s3b)
- **Words:** 31 as built (s3b: 34); the ~18 estimate missed that most field
  names are two words. The build warns. These are row labels in a dense data
  visual, which is the open question in `making_slides.md`.

### s3b: Same word. Three different models. (step 2)
- **Claim:** Forcing one shared definition gives you one bloated model that
  every context has to carry. DDD says let them diverge.
- **Encoding:** the same matrix, unchanged, plus a fourth column, **"one
  shared Customer"**: every one of the 13 rows filled in `--quiet` grey (it
  belongs to no context), with an ink outline. Nothing else moves.
- **Highlight:** the fully filled fourth column next to the three sparse ones.
- **Sequence:** step 2 of 2. Same map, one added column.
- **Glance target:** one column is full where the others are mostly empty.
- **Dig-in hooks:** "Which of those 13 fields does Shipping actually need?"
- **Notes:** the "Domain-driven design's answer…" paragraph and the paragraph
  after it move here from s3.

### s4: The payoff: scoped, coherent conversation
- **Claim:** Ambiguity is unavoidable. The expensive part is *unacknowledged*
  ambiguity, where both sides stay confident while the data goes silently wrong.
- **Encoding:** two horizontal lanes on the same time axis (left → right =
  how long the work goes on). No numbers on the axis: it's a conceptual chart.
  - Both lanes start at the same ambiguous word, **"Customer"**, sent by
    Sales (`--ctx-1`) to Billing (`--ctx-6`). Each lane is a pair of parallel
    tracks, one per side.
  - **Acknowledged** (top): right after the start, an ink translation
    mark (↔ "which Customer?") joins the two tracks. After it, the two tracks
    run together. The lane is short and ends with ✓.
  - **Unacknowledged** (bottom): no translation mark. The two tracks drift
    apart slowly, each with a ✓ above it at regular intervals (both sides
    confident). The lane runs much longer and ends in a single ✗,
    "silently wrong".
  - Length of the drift = how long the mismatch goes unnoticed.
- **Highlight:** the long drifting pair of tracks ending in ✗, against the
  short joined pair.
- **Sequence:** none, but it reuses s3's Sales and Billing hues, so the audience
  already knows what the two colors are.
- **Glance target:** one pair joins early and stops. The other pair drifts apart
  for a long time before something goes wrong.
- **Dig-in hooks:** "How long can the bottom one run before anyone notices?"
  "What does the translation step actually look like?"
- **Words:** acknowledged, unacknowledged, Customer, which Customer?, silently
  wrong (~7).

### s5: The interface invites unboundedness
- **Claim:** The text box invites you to keep adding, so one conversation
  ends up spanning four topics, with vocabulary set for none of them.
- **Encoding:** the deck's conversation symbol (a tall rounded box, one bar per
  message, oldest at top). The input box with the blinking cursor sits at the
  bottom, the largest ink mark on the slide.
  - **19 bars, one per message, true counts:** msgs 1–5 debug, msg 6
    architecture question + msgs 7–11 redesign (architecture, 6 bars), msgs
    12–18 tests for the original function (7 bars), msg 19 other file (1 bar).
  - Hue = topic (see color key). **No outline** around the conversation and
    no dividers between topics: no boundary was set.
  - Direct labels to the right of each run, with message ranges: "1–5
    debug", "6–11 architecture", "12–18 tests", "19 other file".
  - Overlay mark: a small ink arrow at msg 6 where the first hue change
    happens, the point where drift begins.
- **Highlight:** four hues stacked in one box with nothing separating them.
- **Second layer:** the tests run (12–18) is about the *original*
  function from 1–5. A thin ink bracket joins those two runs, a hint that
  the topics aren't even in order.
- **Sequence:** none.
- **Glance target:** one container, four colors, no lines between them, and
  a cursor inviting more.
- **Dig-in hooks:** "Why does the tests run go back to the first function?"
  "What would this look like split up?" (answered later in the deck)
- **Words:** ~10.

## Decisions (2026-12-01)

1. **s3b:** built as drafted.
2. **s4:** built as drafted (two-lane drift picture).
3. **Deck folder:** just these four slides, as an example.

## Round 1 glance review: all fixes applied (2026-12-01)

Review: `review-round-1.md`. Chelsea asked for every suggested fix, as an
illustration.

- **s3:** empty cells are outline-only ("doesn't exist here"). One bracket
  under "Customer" replaces the three connector lines.
- **s3b:** the shared column is split into three sub-columns, one per
  context. Solid = fields that context uses; hatched in its hue = fields it
  carries but doesn't need (the bloat).
- **s4:** an ink translation node replaces the double-headed arrow. Tracks
  are labeled "Sales" / "Billing" in hue. Dashed guides drop from each lane's
  end to the one shared time axis.
- **s5:**
  - Removed the drift arrow at message 6 and the right-hand color bars.
  - Message 19 is olive.
  - A dashed ghost bar for message 20 sits above the cursor.
  - New overlay mark: a dashed empty circle at the start of each topic,
    labeled once "no terms set".
- **Word budget after fixes:** s3 31, s3b 34, s5 16 (warnings).

# Glance Review

Status: **first draft (2026-12-01), being tried out with Chelsea on version 4 of
slides 3–5.** This is the review step in the workflow in `making_slides.md`.

## The heuristic

A good visual, at first glance, **immediately reveals something important**
about the information it conveys. As a bonus, it **invites the viewer to dig
in** and explore further.

This review turns that into observations someone can write down, so the
result is evidence and not an opinion of how good the slide looks.

## Why the reviewer must not know what the slide means

A first glance only happens once. Someone who has read the brief or the
speaker notes already knows the point and can't un-know it. So the review
has two parts kept apart:

- **Pass A (the glance):** a reviewer who has seen **only screenshots**
  writes down what it sees. It never reads `brief.md`, the notes, the slide
  HTML, or anything else in the repo.
- **Pass B (the comparison):** the agent that built the slides compares
  Pass A's notes against the brief, after Pass A is finished.

## Inputs

Render the slides with:

```
node agent-tools/scripts/render-slides.js decks/<deck> <review-dir> --slides <id1,id2,...>
```

Use an untracked folder for `<review-dir>`, such as a scratch directory. For each
slide it writes `<id>-full.png` (what the audience sees) and
`<id>-shapes.png` (the same slide with all text made invisible, so only shape,
color, size and position remain), plus `manifest.json`. Text inside raster
images is not hidden.

## Pass A: the glance

Run the reviewer **twice, each time fresh**, so neither run has seen the
other's screenshots:

1. **Shapes run:** given only the `-shapes.png` files.
2. **Full run:** given only the `-full.png` files.

The reviewer looks at each screenshot as if seeing it for the first time
during a talk, a few seconds after the slide appears, and reports:

- **Entry point:** the first element the eye lands on, and what makes it
  win (size, contrast, color, isolation, position).
- **Takeaway:** the one thing the slide says, as a sentence. If nothing
  comes through yet, say "nothing yet". Don't guess at what the author
  probably meant.
- **What it took:** what had to be looked at or read before the takeaway
  formed. In the full run, quote the words that were needed.
- **Questions:** every question the slide makes the viewer want to ask,
  each tagged as one of:
  - **data:** about the information shown ("why is this group so much
    bigger than the others?"). These are the invitation to dig in.
  - **encoding:** about how to read the picture ("what does the pink
    mean?", "is bigger better here?"). Each one is a cost, because the viewer
    is decoding instead of learning.
- **Next look:** after the takeaway, where the eye goes next, and whether
  there's a visible second layer of detail to explore, or nothing more.

Reviewer rules:

- Report only what's in the screenshot. Don't suggest fixes and don't
  rate the slide. Pass B does that.
- Don't soften. "Nothing yet" and "I don't know what the colors mean" are
  useful findings.
- One section per slide, in manifest order, headed with the slide id.

## Pass B: the comparison

The agent that built the slides reads both Pass A reports next to
`brief.md` and fills in one row per slide:

| Check | Pass | Fail |
|---|---|---|
| **Reveals at a glance** | The shapes-run takeaway matches the brief's claim | The claim only arrives in the full run, or not at all |
| **Lands in the right place** | The entry point in both runs is the brief's highlighted difference | The eye lands somewhere else |
| **Invites digging in** (bonus) | At least 2 data questions and 0 encoding questions, across both runs | Mostly encoding questions, or no questions at all |

"Matches" means the same idea, not the same words. When it's partial (the
takeaway is true but smaller or vaguer than the claim), mark it **partial**
and say what's missing.

For every check that isn't a pass, write **one suggested fix**, tied to
a rule in `making_slides.md` where one applies (e.g. "rule 6: the
highlighted difference is the same lightness as everything else").

## After the review

- Show Chelsea the Pass B table and both Pass A reports. She decides which
  fixes to make.
- At most **two review rounds** per set of slides. If a slide still fails
  after two rounds, stop and discuss it with Chelsea instead of continuing to
  revise.

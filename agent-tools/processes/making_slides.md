# Making Slides

Status: **first draft (2026-11-03), still being worked out with Chelsea.**
This is Part 3 of `agent-tools/context-history/plans/2026-11-02-visual-slides-plan.md`.

## The goal

Each slide should help the audience understand what the speaker notes say.
The notes carry the words. The slide carries a picture that **encodes the
idea**: color, shape, size, position, and what sits next to what all stand for
something real in the claim.

When in doubt, choose an instructive visual over text, and choose text over a
decorative or seductive visual.

## Three kinds of visual

The framing comes from Edward Tufte (*Envisioning Information*, and his idea of
chartjunk). Check every visual on a slide against these three.

| Kind | What it does | Example | Keep it? |
|---|---|---|---|
| **Instructive** | Encodes information that supports the slide's one claim. Taking it away makes the claim harder to grasp. | Bars sized by token count; context windows colored by who wrote them; two side-by-side flows where only the changed step is highlighted. | Yes. This is the goal. |
| **Decorative** | Adds nothing and competes with nothing. Neutral filler. | A gradient, a generic icon beside a heading, an ornamental border. | Keep it only if it's part of the theme. Never add it to fill space. |
| **Seductive** | Interesting or striking but **not about the claim**. It draws attention and memory away from the point. | A funny image, a detailed diagram of something next door to the topic, an animation that looks good but doesn't stand for anything. | No. This is worse than decorative because it actively competes with the point. |

"Seductive details" is also the term used in learning research (Harp & Mayer,
1997): material that is interesting but off-point lowers what people remember of
the main point.

## How to design an instructive visual

1. **Start from the notes, not the picture.** Write the slide's one claim in a
   sentence. If you can't, the slide has more than one idea. Split it.
2. **Name the variables in the claim.** What quantities, categories, sequences
   or relationships does it depend on? ("Context grows with each turn; most of
   it was written by tools, not the user." Variables: turn, amount of context,
   author.)
3. **Give each variable one visual channel**, and say so explicitly:
   - position or order → sequence, time, steps
   - juxtaposition (side by side, same scale) → comparison
   - length or area → quantity (keep proportions true)
   - color hue → category (a label, like a noun)
   - color lightness or saturation → amount (a measure)
   - containment or overlap → membership, shared versus unshared
   - size and relative size

   When the categories have an order (bad → fine → great):
   - Use a **diverging scale** with a neutral midpoint. Hue says which side of
     the midpoint a value is on. Lightness says how far from it.
   - Put "not applicable" and missing data **outside the scale**, as a neutral
     gray. Never show them as the lowest value.
   - Prefer orange versus blue for bad versus good. Avoid red versus green.
4. **One channel, one meaning.** Don't use the same color for "Claude wrote it"
   on one slide and "this is bad" on the next. Don't make one channel carry two
   variables. The one exception is a planned re-encoding inside a sequence (see
   "Sequences" below). Even then, the change has to be visible and explained on
   the slide where it happens.
5. **Give extra variables their own marks.** A yes/no variable ("recommended",
   "this is the one we mean") gets an overlay mark, such as a star, an ✕ or an
   arrow. Don't recolor the marks underneath it. When the categories come in
   related groups, use **families**: one hue per family, and dash, shape or fill
   for the variant within it (e.g. "builds on" solid green, "enables" dashed
   green). Use the second channel as well as hue whenever hue alone might not be
   visible, such as for colorblind viewers or on a washed-out projector.
6. **Make the difference the most visible thing.** If the claim is about a
   change, everything that didn't change should be quiet: muted, grey, smaller.
   Highlight only what the audience needs to notice.
7. **Label directly when there are few marks; use a legend when there are many.**
   - With a handful of marks or categories, put short labels on the marks
     themselves.
   - When many marks share a few categories (a matrix of colored cells, a field
     of colored dots), labeling every mark is clutter. Use a legend instead:
     - Order the legend the same way as the scale (bad → good, not alphabetical).
     - Place it next to the chart.
     - If the legend needs explaining, give it its own slide just before the
       data, so the audience learns the key before they need it.
   - SVG `<text>` counts toward the 15-word budget, so labels are words, not
     sentences.
8. **Use theme colors.** Color through the deck's CSS custom properties so the
   encoding still holds when the deck is re-themed. Give every data color its
   own dark-theme value, usually lighter and less saturated, tuned to keep the
   same contrast against the dark background. Don't just reuse or invert the
   light value. Check the encoding in both themes and for colorblind viewers.

## Sequences: one map, a moving highlight

When the notes walk through a process, a system or a space step by step, don't
draw a new picture for each step. Draw **one map** and repeat it across slides.
Only the emphasis changes: an outline around the current part, a tint, an ✕ on
the spot being discussed.

- **Nothing else moves.** Keep the layout, sizes and colors the same from slide
  to slide. Then the only thing that changes on screen is the thing the speaker
  is talking about, and the eye finds it without searching.
- **Brief the sequence once.** In `brief.md`, describe the map once, then list
  what each slide in the sequence highlights.
- **Building up is a sequence too.** A chart can gain one element per slide:
  first the axes and region, then a callout, then a marker. Each slide adds one
  thing.
- **Same picture, new question.** The map can end the sequence by keeping its
  layout and recoloring it by a different variable (e.g. first "kind of step",
  then "which system runs it"). This is the one planned exception to "one
  channel, one meaning". Put the new legend on that slide so the change is
  explicit.

## Showing magnitude and conceptual space

- **Make big ratios countable.** When the claim is about scale (10×, 1000×), a
  pair of bars hides how big the gap is. A **unit chart** shows it: one small
  mark per unit, with the large quantity as a field of marks and the small one
  as a few, or a single mark. If the small side is easy to miss, point an
  annotation (an arrow) at it.
- **Conceptual charts are allowed, honestly.** When the claim is about a
  trade-off or a space of possibilities, not measured data, a chart can have
  labeled axes and no numbers. Shade a region to show what's possible and place
  a marker to show where something sits. It still has to pass the honesty test:
  no tick values, gridlines or point clouds that suggest data that doesn't exist.

## Quiet frame, loud data

- **The frame is the faintest thing on the slide.** Axes, gridlines, ring bands,
  table borders and background panels use the lightest theme tints. The data
  marks are the most saturated, highest-contrast things on the slide.
- **Dense detail is fine if the pattern reads first.** A data slide may carry
  small detail, such as text inside matrix cells or labels on many points, as
  long as the overall pattern of color and shape carries the claim on its own.
  The detail is for people who lean in. The pattern is for everyone.

## Let the data shape the layout

- **Size containers by what they hold.** A band, row or ring with more items
  should be bigger, so space tracks the data instead of being split evenly.
- **Merge empty bins.** If consecutive time periods or categories hold nothing,
  combine them instead of drawing empty space that crowds out the populated
  ones. Label the merged bin with its full range (e.g. "1790s–1800s").
- **Reserve room for labels.** Plan where labels go before placing marks, and
  leave a clear gap for them, so labels never sit on top of data or on each
  other.
- **Halo text that crosses marks.** Where a label overlaps lines or fills, give
  it a background-colored outline (`paint-order: stroke` with a stroke in the
  surface color) so it stays readable.

## Tests to run on every visual

- **The removal test:** if this element were deleted, would the audience
  understand the claim less well? If not, it's decorative or seductive. Remove it.
- **The legend test:** can you say what every color, size and position means?
  ("Size = tokens. Color = author. Left to right = turns.") If some property has
  no meaning, make it uniform.
- **The glance test:** with the notes hidden, does the picture alone suggest the
  claim within a few seconds? If someone has to read to get it, the visual isn't
  doing the work yet.
- **The honesty test:** are sizes in proportion to the quantities? Does
  anything imply a precision, trend or comparison that the claim doesn't make?
- **The blur test:** imagine all the text on the slide blurred out. Does the
  pattern of color, shape and position still carry the claim? If the meaning
  only lives in the text, the visual is a table in disguise.
- **The sequence test:** for slides that share a map, flip between them. Does
  anything change other than the highlight? If so, either make it stay the same
  or make the change intentional and explained.
- **The word budget:** a build warning means the slide is leaning on text.
  Treat it as a cue to rethink the visual, not just to trim words. Use
  `data-words="ok"` only for slides meant to be text, such as quotes.

## Workflow (outline; to be expanded)

1. **Brief before building.** Before writing slide HTML, write the deck's
   `brief.md`. For each slide, record:
   - **Claim:** one sentence.
   - **Encoding:** each variable and its channel (e.g. "size = tokens; hue =
     author; x = turn").
   - **What's highlighted:** the one difference the eye should land on.
   - **Sequence:** if the slide is part of a one-map sequence, which sequence it
     belongs to and its step number.

   For the deck as a whole, record a **color key**: every category and every
   scale the deck uses, with its CSS custom property. Each new slide takes its
   colors from this key, so the encoding stays the same across the deck.
2. **Chelsea approves the brief** before any slide HTML is written.
3. **Build** the slides from the brief. Put the explanation in `aside.notes`.
4. **Check** each slide against the tests above. Run the build and read the
   word-budget warnings.
5. **Glance review.** Follow `agent-tools/processes/glance_review.md`: render
   the slides with `agent-tools/scripts/render-slides.js`, have a reviewer that
   has seen only the screenshots record its first glance (Pass A), then compare
   what it saw against the brief (Pass B). Show Chelsea the results. She
   decides which fixes to make. At most two review rounds.

## Open questions

- **Source check:** the instructive / decorative / seductive taxonomy above is
  how Claude reconstructed it. Chelsea, please confirm the wording and the page
  or chapter in *Envisioning Information* (or wherever it actually lives) so this
  doc quotes Tufte accurately instead of paraphrasing from memory.
- Should *Envisioning Information*'s four uses of color (to label, to measure,
  to represent reality, to enliven) become a section of their own?
- Should a worked example (one wordy slide from `decks/unbounded-contexts`,
  its brief, and the rebuilt visual) live in this doc?
- When the visual building blocks (Part 2) exist, list them here with the kind
  of claim each one suits (compare, flow, scale, overlap).
- **Word budget on dense data slides:** should text inside a data visual (cell
  text, point labels, tick labels) count toward the 15-word budget the same way
  as prose? As written, it does, which pushes against the "dense detail is
  fine" guidance above.
- **Detail on demand:** in HTML decks, a data visual could show more on hover
  (a tooltip) or offer a table view. Is that useful while presenting, or only
  when someone reads the deck on their own afterwards?
- **Citing the reference examples:** the guidance on sequences, ordered scales,
  overlay marks, unit charts and data-shaped layout was drawn from the slides
  in the repo's `references/` folder. That folder is gitignored, so this doc
  describes the examples rather than linking to them. Should the references be
  named here as worked examples anyway, or kept somewhere tracked?
- **Which references count:** the data-visualization reference deck also
  includes a book cover and a photo of a bookshelf. They were left out here as
  context, not data visualization. Is that the right call?

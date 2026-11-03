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
4. **One channel, one meaning.** Don't use the same color for "Claude wrote it"
   on one slide and "this is bad" on the next. Don't make one channel carry two
   variables.
5. **Make the difference the most visible thing.** If the claim is about a
   change, everything that didn't change should be quiet: muted, grey, smaller.
   Highlight only what the audience needs to notice.
6. **Label directly, briefly.** Put short labels on the marks themselves
   instead of a legend. SVG `<text>` counts toward the 15-word budget, so labels
   are words, not sentences.
7. **Use theme colors.** Color through the deck's CSS custom properties so the
   encoding still holds when the deck is re-themed. Check that the encoding still
   reads in the dark theme and for colorblind viewers. Don't rely on red versus
   green alone.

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
2. **Chelsea approves the brief** before any slide HTML is written.
3. **Build** the slides from the brief. Put the explanation in `aside.notes`.
4. **Check** each slide against the tests above. Run the build and read the
   word-budget warnings.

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

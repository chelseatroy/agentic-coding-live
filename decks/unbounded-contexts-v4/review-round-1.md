# Glance review, round 1 (2026-12-01)

Process: `agent-tools/processes/glance_review.md`. Slides: s3, s3b, s4, s5 as
first built from `brief.md`. Pass A ran two fresh `glance-reviewer` agents,
one on the text-hidden screenshots and one on the full screenshots. Each saw
only its own folder of PNGs.

## Pass B: comparison against the brief

| Slide | Reveals at a glance | Lands in the right place | Invites digging in |
|---|---|---|---|
| s3 | **Pass.** Shapes run: "each group gets its own slice, with no overlap." | **Pass.** Both runs land on the staircase of colored blocks. | **Fail.** 6 data questions, 4 encoding questions. |
| s3b | **Partial.** Both runs see "one column covers every row", but neither can tell whether that's the problem or the fix. The claim (one bloated model every context has to carry) doesn't come through. | **Pass.** Both runs land on the outlined column. | **Fail.** 3 data questions, 6 encoding questions. |
| s4 | **Pass.** Shapes run: "small steps that each look fine add up to failure." | **Pass.** The drifting pair and the ✗ (in both runs). | **Fail.** 5 data questions, 7 encoding questions. |
| s5 | **Partial.** Both runs see one chat that moves through colored phases. Neither sees why that's a problem: the cursor doesn't come across as an invitation, and "no vocabulary set" isn't encoded at all. Full run: "I couldn't tell what's wrong with that." | **Partial.** Full run: the colored stack (pass). Shapes run: the drift arrow at message 6 (not the highlight). | **Fail.** 5 data questions, 9 encoding questions. |

Dig-in hooks from the brief that did come up:
- s3: "Is there *any* field they share?" Full run: "Are there really no
  shared fields? Things like name, email or ID…"
- s3b: "What goes wrong when one object holds all 13 fields?"
- s4: "How long can the bottom one run…?" Shapes run: "At what point does
  the drift become a failure?"

Not noticed by either run: the second layer on s3 (three fields ending in
"history").

## Suggested fixes (one per failing check)

**s3, invites digging in:**
- Grey cells read as "de-emphasized content", not "this field doesn't exist
  here".
- Fix (rule 3, missing data): draw empty cells as a thin outline with no fill,
  so they read as absent.
- Also: the thin lines from "Customer" to the headers are an unexplained
  channel (removal test). Replace them with one bracket spanning the three
  headers.

**s3b, reveals at a glance:**
- A uniform grey column looks neutral, not costly.
- Fix (rule 6, make the difference the most visible thing): split the shared
  column into three narrow sub-columns, one per context. Every cell is filled,
  but the cells a context doesn't need are hatched in its hue. The hatched
  area *is* the bloat.

**s3b, invites digging in:**
- Fix: covered by the same change. The before/after and good/bad questions go
  away once the cost is visible.

**s4, invites digging in:**
- The double-headed arrow reads as "measuring the gap". The time axis sits
  only under the bottom lane, and the colors aren't named.
- Fixes:
  - Replace the arrow with a small ink node joining both tracks (a
    translation step).
  - Run one time axis under both lanes (rule 3: juxtaposition on the same
    scale).
  - Label the start of each track "Sales" and "Billing" in its hue (rule 7).

**s5, reveals at a glance:**
- Nothing on the slide shows the cost. Absence (no outline, no vocabulary)
  can't be seen without something to compare it against.
- Fix (a sequence-style build): add a faint ghost bar above the cursor for
  message 20, so the open input reads as "and more is coming into the same
  box".
- The "no vocabulary" half of the claim may need its own mark. **Discuss with
  Chelsea.**

**s5, lands in the right place:**
- The drift arrow outranks the colored stack.
- Fix (removal test): remove it. The hue change already marks where the
  drift starts.

**s5, invites digging in:**
- Remove the right-hand color bars, which repeat the bands (removal test).
- Give message 19 a hue, not slate: slate reads as a different *status*, not
  a different topic.

## Notes on the process itself (for Chelsea)

- **Every slide failed "0 encoding questions".** The reviewer is told to list
  *every* question, so the bar may be too strict. "No more encoding questions
  than data questions" would have passed s3 and failed the others.
- **Shapes-run artifacts:** one shapes-run encoding question ("the parent
  node is invisible") exists only because the "Customer" label is text. Pass
  B could ignore shapes-run questions about elements that are labels only.

---

## Pass A: shapes run (verbatim)

### s3
- **Entry point:** The three colored header blocks at the top (blue, green, orange) catch the eye first, followed right away by the stair-step pattern of saturated blocks running diagonally from top-left to bottom-right. Saturation wins: everything else is pale grey. The whole grid sits just right of center, and the left third of the slide is empty.
- **Takeaway:** One parent splits into three categories, and each category owns a separate block of rows that the other two leave empty. The diagonal reads as "each group gets its own slice, with no overlap."
- **What it took:** Seeing the faint connector lines from one point at the top to the three headers, then noticing that each colored column lights up only in its own row band (5 blue, 4 green, 4 orange) and is grey everywhere else.
- **Questions:**
  - data: What do the three categories have in common, given they come from one parent?
  - data: Why does blue have 5 items and the others 4?
  - data: What would sit in the grey cells if they weren't empty? Is that cell not applicable, or is it something being ignored?
  - encoding: Are the grey cells empty or just de-emphasized? It's unclear whether they hold content.
  - encoding: The parent node at the top of the connector lines is invisible. There's no shape there, only lines meeting at a point, so I can't tell what the three split from.
- **Next look:** The eye moves down the diagonal and then to the grey off-diagonal cells. There's no visible second layer beyond counting items per group. The empty left third draws a glance but holds nothing.

### s3b
- **Entry point:** The new dark-outlined column on the right. It's the only element with a heavy dark border, and it stands apart from the grid. Because the left grid matches s3 exactly, the change pulls the eye.
- **Takeaway:** Next to the three separated groups is a fourth thing that covers every row at once. It spans all 13 rows with no gaps, unlike the diagonal.
- **What it took:** Comparing the right column with the grid: it has a header plus a block on every row, all in the same medium grey, lined up with all three row bands.
- **Questions:**
  - data: What is the outlined column, and why does it span everything the three groups split up?
  - data: Is the right column better or worse than the three-way split? The picture doesn't say which side is favored.
  - encoding: Why is the outlined column grey (neutral or de-emphasized) when it's the element being highlighted? The outline says "look here," but the fill says "unimportant."
  - encoding: There's no connector between the right column and the tree at the top. Is it a peer of the three categories, an alternative to the parent, or something else?
- **Next look:** The eye goes back and forth between the diagonal and the full right column, row by row. That comparison is the second layer. There's nothing beyond it.

### s4
- **Entry point:** The large X at the right end of the diverging lines. It's the biggest mark, isolated, and placed where the eye ends after following the lines. The diverging blue/orange pair is the biggest shape, and the X wins right after it.
- **Takeaway:** Two cases. Top: two separated lines are pulled together and run parallel, which gets a check. Bottom: two lines start together and slowly drift apart over time. Every step along the way gets a check, but the end result gets an X. Small steps that each look fine add up to failure.
- **What it took:** Reading the time arrow along the bottom, seeing the checks evenly spaced along both diverging lines, and comparing the single check at the end of the top pair with the X at the end of the bottom pair. The vertical double arrow on the top pair hints at "gap being closed."
- **Questions:**
  - data: What are the blue and orange lines? Two parties, two versions, two models?
  - data: At what point does the drift become a failure? The checks never stop before the X.
  - data: Is the top case a different situation or a fix for the bottom one? Its relationship to the bottom case is unclear.
  - encoding: In the top case, does the double arrow mean "the gap was measured" or "the gap was closed"? It sits on the separated part, before the lines meet.
  - encoding: The time axis sits only under the bottom pair. Does time apply to the top pair too?
- **Next look:** The eye follows the checks along the diverging lines from left to right, then returns to the top pair to compare. The repeated checks reward a second look. There's no further layer.

### s5
- **Entry point:** The tall panel of colored stripes, specifically the bold dark arrow pointing at the first yellow row. That arrow is the darkest, highest-contrast mark outside the panel, and the color band changes exactly where it points.
- **Takeaway:** This is a long, alternating back-and-forth log (it looks like a chat transcript: staggered left/right rows with an input box at the bottom) split into three colored phases plus one final grey row. Something points at the start of the middle phase, and a curved arrow loops from the third phase back up into the first.
- **What it took:** Recognizing the staggered rows and the cursor box as a chat or conversation, then matching the colored side bars on the right to the row bands, then tracing the curved arrow from the pink section back to the blue section.
- **Questions:**
  - data: What changes between the blue, yellow, and pink phases? Are they topics, sessions, or something else?
  - data: What does the loop from pink back to blue mean: referring back, going back, or repeating?
  - data: Why is the last row grey and alone?
  - encoding: What does the straight bold arrow at the yellow boundary mean, compared with the thin curved arrow? Two arrow styles with no visible difference in meaning.
  - encoding: Are the right-side bars a summary of the colors, a scrollbar, or a measure of size? They repeat the band colors without clearly adding anything.
  - encoding: Is the blinking-cursor box something about to be typed, or just set dressing?
- **Next look:** After the takeaway, the eye moves between the two arrows and the right-side bars, comparing band lengths (blue 5 rows, yellow 6, pink 7, grey 1). That's a possible second layer: the phases grow longer. But it isn't clear the length is meant to be read.

## Pass A: full run (verbatim)

### s3
- **Entry point:** The three colored header pills ("Sales" blue, "Shipping" green, "Billing" orange) and the colored bars below them. The bars step down from left to right like a staircase. They win on saturated color against pale gray and on that diagonal pattern. The bold "Customer" heading above is a close second because it's the biggest type on the slide.
- **Takeaway:** "Customer" is split into three separate sets of fields, one each for Sales, Shipping and Billing, and the sets don't overlap.
- **What it took:** The staircase shape plus "Customer", "Sales", "Shipping", "Billing". The idea of no overlap came from the shape alone, before I read any field names. To be sure the sets are really different I skimmed a few labels: "lead score", "shipping address", "payment method".
- **Questions:**
  - data: Are there really no shared fields? Things like name, email or ID would normally be used by all three.
  - data: Is this one record that three teams use, or three different records?
  - data: Why does Sales have 5 fields while Shipping and Billing have 4?
  - encoding: Does a pale gray cell mean "this team doesn't use this field" or "this team can't see this field"?
  - encoding: What do the thin lines from "Customer" to the three headers mean: "is made of", "is seen as", or "splits into"?
- **Next look:** Down the list of field names on the left, which is a readable second layer. After that there's nothing more. The empty right half of the slide gives the eye nowhere to go.

### s3b
- **Entry point:** If you've just seen s3, it's the new boxed column on the right with "one shared Customer" in a dark outline. It's new, it stands apart from the rest, and it's the only thing with a heavy border. On its own, the colored staircase would probably still win, because the new column is a flat gray-blue with no color.
- **Takeaway:** One shared Customer object holds every field that all three teams use. I couldn't tell whether that's presented as the problem or the fix.
- **What it took:** "one shared" and "Customer" in the box, and comparing its rows with the staircase rows (they line up one to one). Nothing tells me whether the shared column is good or bad, so the takeaway stops at "this is what exists".
- **Questions:**
  - encoding: Is the gray column what exists now, or a proposal? Is it the "before" or the "after" next to the colored columns?
  - encoding: Is the gray meant to look dull or lifeless (bad), or just neutral?
  - encoding: The "Customer" heading's connector lines go to the three colored columns but not to the shared one. Is the shared Customer the same "Customer" as the heading, or a separate thing?
  - data: Does every team see and carry every field in the shared object, for example Shipping carrying "lead score"?
  - data: What goes wrong when one object holds all 13 fields?
- **Next look:** Back and forth between the gray column and the colored columns, matching rows. There's no extra detail inside the gray column. Every bar looks the same, so the only thing to explore is the row-by-row comparison.

### s4
- **Entry point:** The long blue and orange lines in the bottom half, which pull apart from left to right. Then the large "X" at their right end. They win on length, thickness, saturated color and the fanning-out shape. The bold headings "acknowledged" and "unacknowledged" are read right after.
- **Takeaway:** When the two meanings of "Customer" aren't acknowledged, they quietly drift apart over time while every check passes, and you end up "silently wrong". When someone asks "which Customer?" early, the two stay separate but under control and end with a check mark.
- **What it took:** "unacknowledged", "silently wrong", "time", and the check marks along both lines. For the top half: "acknowledged", "which Customer?", and the final check mark. The bottom-half story formed from the shapes plus "silently wrong". The top half needed the words.
- **Questions:**
  - encoding: Do blue and orange mean Sales and Billing from the earlier slides? If so, where did Shipping (green) go?
  - encoding: In the top half the lines move closer and then run parallel. Does that mean they were reconciled, kept apart on purpose, or merged? I couldn't tell.
  - encoding: What does the vertical double-headed arrow at "which Customer?" mean? Is it a question being asked, or a gap being measured?
  - encoding: What are the check marks: tests passing, code reviews, deploys?
  - encoding: The "time" axis sits only under the bottom half. Is the top half on the same timescale? Is it shorter because the problem gets fixed sooner?
  - data: What actually happens at the "X"? Who finds the mistake, and how?
  - data: If every check passed, why didn't the checks catch the drift?
- **Next look:** Back and forth between the two halves to compare them. The check marks are a small second layer (they're evenly spaced and on both lines). Beyond that, there's nothing to dig into.

### s5
- **Entry point:** The stack of colored rounded bars inside the light-gray panel: blue, then yellow, then pink, then one dark gray. Then the bold labels on the right: "debug", "architecture", "tests", "other file". They win on size, central position and the colored bands. The black horizontal arrow pointing at the first yellow bar pulls attention next.
- **Takeaway:** A single chat session of 19 messages wandered through debugging, architecture, tests and another file, and at one point it came back to "the same function" it started on. I couldn't tell what's wrong with that, or what "the curse" is.
- **What it took:** "1–5 debug", "6–11 architecture", "12–18 tests", "19 other file", "same function". I also had to guess that the panel is a chat window, based on the alternating left/right bars and the empty input box with a cursor at the bottom.
- **Questions:**
  - encoding: Is this a chat? Are the alternating left and right bars user turns and assistant turns?
  - encoding: What does the black horizontal arrow at message 6 mark? Where things went wrong, where the topic changed, or "you are here"?
  - encoding: The "same function" arc runs from about message 15 up to about message 3, with the arrowhead at the top. Does it mean the tests are about the function from the debug stage, or that the conversation went back to it?
  - encoding: Why is message 19 a different color (dark gray) and alone?
  - encoding: What is the empty input box with the cursor saying? That the next message is about to be typed into all of this?
  - data: Why did a debugging session turn into architecture and then tests?
  - data: What does the panel heading "THE CURSE" refer to? Nothing visible on the slide explains it.
- **Next look:** The right-hand legend and the "same function" arc. They're the only parts with words, and the arc invites tracing which messages it connects. The bars themselves have no detail inside, so there's no further layer once the topic bands and the arc are read.

# Brief: The Curse of Unbounded Contexts (instructive)

Status: **approved 2026-11-03** (hue = context: yes; s17: split pairs; folder name: yes).
First draft of the slides built from it the same day.
Process: `agent-tools/processes/making_slides.md`
Speaker notes: copied unchanged from `decks/unbounded-contexts/index.html`.
Slide order and ids: same as the original (26 slides).

## What the last attempt got wrong (`decks/unbounded-contexts-visual`)

It met the word budget, but many visuals fail the process's tests:

- **Hue means something different on every slide.** Orange is the LLM's wrong
  guess, then Billing, then GraphQL, then Implement, then a ✗. Green is a
  constraint, then Shipping, then "correct", then Decide. Section labels add a
  third set of meanings. The audience can't learn the colors.
- **Decorative icons.** The practices row, the four mode cards (magnifier,
  hammer) and the Sales/Shipping/Billing pictograms all fail the removal test.
  They name things but don't show anything about them.
- **Some pictures don't carry the claim.** "Same word, three models" shows
  three icons, not three *different models*: the fields that make them
  different never appear. The "payoff" slide's flow (terms → questions →
  answers) doesn't show "unacknowledged ambiguity" at all.
- **The 2×2's fill colors are arbitrary.** The purple "discipline" cell looks
  like the best cell, not the most expensive one.

Worth keeping: the constraint-share bars (s9) and the re-anchor sawtooth (s10).
Both encode a real proportion.

## One visual language for the whole deck

The deck uses one small set of symbols, so the audience learns them once and
then reads every slide.

| Symbol | Means | Never means |
|---|---|---|
| **A conversation** = a tall rounded box. **Messages** = horizontal bars stacked top to bottom in time order. | One chat window and its history. | Anything else. |
| **Hue of a bar or box** | **Which context** (domain, meaning or mode) it belongs to. Each slide labels its hues directly. Recurring ones keep the same color: ML pipeline, ORM/DB, REST, GraphQL. | Right/wrong, good/bad, section, speaker. |
| **Solid dark outline** around a box | A **boundary**: this context was scoped on purpose. | Decoration. A box with no deliberate scope gets no outline. |
| **Dark pin** (a round-headed marker) | A **constraint** that must hold. | A message. |
| **✗ / ✓** in dark ink | Broken / holds. A shape, not a color, so it's colorblind-safe. | — |
| **Grey** | Everything that isn't the point of this slide. | — |
| **Bar count, length and area** | True counts and proportions (37 messages = 37 bars; 80% REST = 80% of the length). Where the notes say a shape is illustrative (signal weight), there are no numbers on the axis. | Precision we don't have. |

**Palette.** Context hues come from the Okabe–Ito colorblind-safe set, defined
in this deck's `theme.css` as `--ctx-1` … `--ctx-6`. Section labels go neutral
grey. Ink (pins, outlines, ✗/✓) is `--text`.

## Slides

Each slide lists: **Claim** (one sentence, from the notes), **Encoding**
(variable → channel), **Highlight** (where the eye should land), and **Words**
(a rough count against the budget of 15).

### s1: Title
Unchanged: title, subtitle, name. Allowed to be text (`data-words="ok"` if needed).

### s1b: Examples (the hook)
- **Claim:** LLM work goes sideways in two recognizable ways: a wrong meaning
  picked confidently, and a clear constraint that gets buried.
- **Encoding:** Two panels.
  - Left: your "model" bubble in the ML hue; the LLM's reply in the DB hue;
    three grey correction bars; then a reply in the ML hue. Hue = which meaning.
  - Right: a conversation with a pin at message 3, 37 grey bars (really 37),
    and the last bar marked ✗.
- **Highlight:** the hue mismatch on the left; the distance from pin to ✗ on the right.
- **Words:** model, 3, 40 (~4).

### s2: A bounded context is a semantic boundary
- **Claim:** Inside a boundary, each term has one agreed meaning. Outside it,
  you don't assume the meaning carries over.
- **Encoding:** A dark-outlined box (one context hue). Inside, "Customer" and
  "Order" each have **one** arrow to a single meaning. Outside the box, the same
  two words each fan out to **several** faint grey arrows. Arrow count = how many
  meanings are possible.
- **Highlight:** one arrow inside versus many outside.
- **Words:** Customer, Order ×2 (~4).

### s3: Same word. Three different models.
- **Claim:** "Customer" names three unrelated models that share only a name.
- **Encoding:** "Customer" once at the top, with lines to three boxes in three
  context hues (Sales, Shipping, Billing). Each box lists **its own fields** as
  rows: lead score, stage / address, returns / tax ID, credit. No row appears
  in two boxes. Different rows = different models.
- **Highlight:** the field lists don't overlap at all.
- **Words:** ~13.

### s4: The payoff: scoped, coherent conversation
- **Claim:** Ambiguity is unavoidable. The expensive problem is *unacknowledged*
  ambiguity.
- **Encoding:** A 2×2. Columns: word is clear / word is ambiguous. Rows:
  acknowledged / unacknowledged. Cell darkness = cost. Three cells are pale; only
  ambiguous + unacknowledged is dark, with ✓ ✓ (both sides confident) above a ✗
  (data silently wrong).
- **Highlight:** the single dark cell.
- **Words:** clear, ambiguous, acknowledged, unacknowledged, silent bugs (~6).

### s5: The interface invites unboundedness
- **Claim:** The text box invites you to keep adding, so one conversation ends up
  spanning four domains with no boundaries.
- **Encoding:** A text box with a cursor at the bottom. Above it, one
  conversation **without an outline** whose bars change hue four times (debug,
  architecture, tests, other file), each segment labeled directly. No lines
  separate them.
- **Highlight:** four hues in one unbroken stack.
- **Words:** debug, architecture, tests, other file (~5).

### s7: Language mismatch at the start
- **Claim:** Both sides pick a meaning for "model" confidently, and neither
  flags the gap.
- **Encoding:** "model" in the center. Left: "you", arrow to "ML pipeline" (ML
  hue) with ✓. Right: "LLM", arrow to "ORM" (DB hue) with an equal ✓. Same-size
  checks = equal confidence. Below: the LLM's next three replies as DB-hued bars,
  slightly off-axis ("almost right").
- **Highlight:** one word, two hues, two equal ✓.
- **Words:** model, you, LLM, ML pipeline, ORM (~7).

### s8b: Agentic coding skill image
Unchanged.

### s8: The Terminology Block
- **Claim:** 3–5 definitions written before your first question fix the meaning
  for the whole conversation, and take 30 seconds.
- **Encoding:** Two conversations side by side. Left, without a block: reply
  hues alternate ML/DB, with correction bars. Right, with a block: an
  outlined top bar holding `model = pipeline`, `feature = column`,
  `deployment = staging`; every bar below is the ML hue. Same height for both,
  and the right one needs fewer bars to finish.
- **Highlight:** the right column is one solid hue.
- **Words:** ~9.

### s9: Detail loss mid-conversation
- **Claim:** A constraint's share of the context shrinks as messages pile up.
- **Encoding:** Three windows of equal size (small multiples) at messages 3,
  10, 40. The constraint is the pinned bar; its area is a true 1/3, 1/10, 1/40
  of the window.
- **Highlight:** the pinned bar shrinking.
- **Words:** 3, 10, 40 (~3).

### s6: A session without context discipline
- **Claim:** One session drifts through several domains, and the constraint from
  message 3 is broken at message 40.
- **Encoding:** A horizontal timeline 1→40. Segments are hued and labeled by
  domain (pipeline debug, scale, ingestion, tests, deploy, back to code), with
  widths proportional to message counts from the notes. A pin at 3, a ✗ at 40.
- **Highlight:** pin and ✗ at the two ends.
- **Words:** ~10.

### s10: Constraints first. Re-anchor later.
- **Claim:** State constraints in message 1, then restate them every 15–20
  messages to refresh their weight.
- **Encoding:** Constraint share (y, no numbers: illustrative) against message
  number (x). A grey dashed line ("stated at 3, never repeated") decays. A dark
  line starts at message 1 and jumps back up at ~18 and ~36, with a pin at each
  jump.
- **Highlight:** the jumps at the pins.
- **Words:** 1, 20, 40, re-anchor ×2 (~5).

### s11: Goals bleeding into each other
- **Claim:** Mixing modes in one conversation gets you hedged, half-and-half
  answers.
- **Encoding:** One conversation. Your prompts switch from the explore hue to the
  implement hue. The LLM's replies after the switch are **striped** in both hues:
  half explanation, half suggestion. A small second panel shows the brainstorm
  version: five option dots, and "decide" can only pick inside the brainstorm's
  outline.
- **Highlight:** the striped replies.
- **Words:** explore, implement, brainstorm, decide (~4).

### s12: Declare your mode before you ask anything
- **Claim:** Name one of four modes up front, and when the mode changes, start
  a new conversation that carries only conclusions.
- **Encoding:** Four outlined conversations in a row, one hue per mode. Each
  one's first bar is its mode label (the declaration). Between neighbors, a
  narrow arrow carries **one** small dark bar (the conclusion).
- **Highlight:** the first bar of each box, and the single bar crossing each gap.
- **Words:** explore, brainstorm, decide, implement (~4).

### s13: Can't change course
- **Claim:** After 20 messages of REST, a GraphQL pivot is a small signal, and
  corrections can't overcome it.
- **Encoding:** A conversation that is 80% REST hue (true proportion), then one
  GraphQL bar. The replies after it are mostly REST hue with a thin GraphQL
  stripe. Three ✗ correction bars repeat.
- **Highlight:** REST hue flowing back in after the pivot.
- **Words:** REST, GraphQL, 80% (~3).

### s14: Pivots are boundary events, not corrections
- **Claim:** A pivot replaces the context. Start a new conversation that leads
  with the destination and carries only requirements that still hold.
- **Encoding:** Left: the old REST conversation. Right: a new outlined
  conversation whose first bar is GraphQL. Three neutral bars cross the boundary
  (pagination, auth, versioning). No REST-hued bar crosses.
- **Highlight:** only the neutral bars cross.
- **Words:** REST, GraphQL, pagination, auth, versioning (~5).

### s15: Four practices
- **Claim:** The practices are boundary discipline, not tool tricks.
- **Encoding:** One map, reused from s2: two contexts (yours, the LLM's) and the
  boundary between them. Each practice sits where it acts: **charter** draws the
  boundary at the start, **one domain** is the box itself, **handoff** is the
  arrow across, **anti-corruption** is a gate on the boundary.
- **Highlight:** all four sit on the boundary.
- **Words:** ~7.
- **Note:** the notes say "six practices". That's consistent: two (mode
  declaration, re-anchor) were covered earlier, and this slide holds "the
  other four".

### s16: The Conversation Charter
- **Claim:** Three sentences (scope, vocabulary, mode) define a bounded context
  for the conversation.
- **Encoding:** The charter's three lines sit beside the conversation box, each
  with a leader line to the part it creates: **scope** → the outline,
  **vocabulary** → `token = JWT` row inside, **mode** → the box's hue tag
  ("designing").
- **Highlight:** the charter literally builds the box.
- **Words:** scope, vocabulary, mode, token = JWT, designing (~6).

### s17: One conversation, one domain
- **Claim:** Splitting at a domain change is faster than arguing with a
  saturated context.
- **Encoding (Chelsea's pick: split pairs):** three pairs of outlined
  conversations (research | implement, explore | rewrite, brainstorm | decide),
  each one hue and each opening with a charter bar. One dark conclusion bar
  crosses each split.
- **Highlight:** the gap inside each pair.
- **Words:** 6.

### s18: The Carry-Only-Conclusions Handoff
- **Claim:** Carry 2–4 conclusions across. Leave the reasoning, alternatives
  and wrong turns behind.
- **Encoding:** An old conversation of about 20 grey bars (some marked ✗ as
  dead ends) and 3 dark bars. Only the 3 dark bars move across the boundary to
  become the top of the new conversation. 3 of 20 by count.
- **Highlight:** the three bars crossing.
- **Words:** ~3 (bar labels: query layer, index, not ORM).

### s19: The Anti-Corruption Layer Moment
- **Claim:** If a correction fails three times, the models can't be
  translated. Stop and start a new boundary.
- **Encoding:** Shape = model. A circle (Sales Customer) tries three times to
  pass through a square slot (Shipping Customer): ✗ 1, ✗ 2, ✗ 3. Then a new
  outlined box where the square sits on its own.
- **Highlight:** attempt 3 → stop → new box.
- **Words:** 1, 2, 3, new (~4).

### s20: Where this framing tells us LLMs will shine
- **Claim:** Naturally bounded tasks (tight domain, clear success condition)
  need no charter.
- **Encoding:** The s21 axes, introduced early. Only the top-right cell is
  filled, with two examples (Python → TypeScript, regex). The other cells are
  empty grey.
- **Highlight:** the top-right cell.
- **Words:** axis labels plus 3 (~8).

### s21: Where they'll always struggle
- **Claim:** Domain clarity × success clarity sets how much context discipline
  a task needs. The fuzzy/fuzzy corner costs the most.
- **Encoding:** Same axes as s20. Cell darkness = discipline cost: light at top
  right, dark at bottom left. One short label per cell (sweet spot,
  hallucination, needs structure, most discipline).
- **Highlight:** the darkest cell.
- **Words:** ~12.

### s22: The cursor isn't a context. It just looks like one.
- **Claim:** The cursor looks like one coherent context. It isn't, but you can
  draw the boundaries yourself.
- **Encoding:** Callback to s5. Left: the same unbounded four-hue stack with the
  cursor. Right: the same messages regrouped into four outlined, single-hue
  conversations, each with a charter bar.
- **Highlight:** the outlines appearing.
- **Words:** the heading (~8).

### s22b, s23: Image and contact slide
Unchanged.

## Questions for Chelsea

1. Is **hue = context** the right deck-wide rule? It means the same palette
   slot can be "Sales" on one slide and "explore" on another, but it always
   means "which context". The alternative is fewer hues and more reliance on
   outlines.
2. s17: the cost comparison, or the three split pairs?
3. Deck folder name: `decks/unbounded-contexts-instructive/`. OK?

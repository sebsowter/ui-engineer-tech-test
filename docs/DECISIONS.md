# Decisions

> **Write this file yourself, in your own words.** No AI drafting, rewriting or polishing; a spellchecker is fine. See the AI policy in `BRIEF.md`.

Use this document to log meaningful decisions. Short entries of a sentence or two are fine.

Explain what you chose, why, and what the downside is. Communicating design and technical trade-offs is a crucial part of our daily work.

Don't feel you have to include every minor decision.

---

## Part 2: Migration

Decisions you made while migrating the trade detail page: where you followed the reference, where you deviated, and why.

- Decided to audit and fix bugs first.
- Used Home page title size for heading because detail view is a full page.
- Decided to refine the back link arrow icon treatment after claude's first pass.
- Initially the Key economics, Emails and Notes sections were created as panels on grey with gaps between them. I asked for revisions to this so panels were separated by keylines.
- I wrapped details page content in white box with rounded corners, which is a slight deviation from the reference, but would intend to revisit that after the 1200px max-width was removed.

-

## Gaps and problems in the system

Where the page needed something the system doesn't cover, or a token or component looked wrong. For each: what the page needed, what the system offers, what you did, and what you would propose. If you already covered it in `AUDIT.md`, point to it rather than repeating it.

- No Skeleton or Link components.
- No icon set.
- No layout token for the column breakpoint, `--measure-tight` was used as a stand-in.
- Hiding the input focus ring on mouse focus needs a script.
- See AUDIT.md The system itself for more

-

## Other things I noticed

Behavioural bugs or anything else outside the migration that you spotted but didn't fix, and how much each matters.

- Blotter filter counts drop to zero.
- CC isn't shown on emails.
- The WebSocket test is a skipped placeholder.

-

## Part 3: Finesse

What you changed, why it was worth the time, and how you checked it (tools, measurements, devices).

Updated the blotter row heights to 40px, updated the links to stretch over whole row so full row clickable and shortened the duration of the row hover transition. The blotter felt more responsive to the mouse after the changes, but one downside is it's no longer possible to drag-select text in a row. Tested keyboard tabs.

Fixed some problems with the skeleton loaders as they did not align with the blotter rows and caused a performance issue - layout work every frame. Used throttling in Chrome to test.

-

## Next

What you would do with more time.

- Remove the 1200px max-width centered layout, the rounded corners from container, to present as full width.
- Update the logo in the header
- Other points mentioned in AUDIT.md 1b - Closing the gap

-

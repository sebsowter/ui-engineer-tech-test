# Decisions

## Part 2: Migration

Decisions you made while migrating the trade detail page: where you followed the reference, where you deviated, and why.

- Decided to audit and fix bugs first.
- Used Home page title size for heading because detail view is a full page.
- Decided to refine the back link arrow icon treatment after claude's first pass.
- Initially the Key economics, Emails and Notes sections were created as panels on grey with gaps between them. I asked for revisions to this so panels were separated by keylines.
- I wrapped details page content in white box with rounded corners, which is a deviation from the reference, but would intend to revisit that after the 1200px max-width layout was removed.

## Gaps and problems in the system

- No Skeleton or Link components.
- No icon set.
- No layout token for the column breakpoint, `--measure-tight` was used as a stand-in.
- Hiding the input focus ring on mouse focus needs a script.
- See [AUDIT.md: The system itself](AUDIT.md#the-system-itself)

## Other things I noticed

- Blotter filter counts drop to zero.
- CC isn't shown on emails.
- The WebSocket test is a skipped placeholder.

## Part 3: Finesse

Updated the blotter row heights to 40px, updated the links to stretch over whole row so full row clickable, and shortened the duration of the row hover transition. The blotter felt more responsive to the mouse after the changes, but one downside to that - it's no longer possible to drag-select text in a row. Tested by using mouse and keyboard tabs.

Fixed some problems with the skeleton loaders as they did not align with the blotter rows and the animations were causing layout work every frame. Used throttling in Chrome to test them.

## Next

What you would do with more time.

- Remove the 1200px max-width centered layout, the rounded corners from container, and migrate to use a full screen layout.
- Update the logo in the header
- Other points mentioned in [AUDIT.md: 1b. Closing the gap](AUDIT.md#1b-closing-the-gap)

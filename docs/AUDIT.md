# Audit

> **Write this file yourself, in your own words.** No AI drafting, rewriting or polishing; a spellchecker is fine. See the AI policy in `BRIEF.md`.

Part 1: your review of the trades list migration (`/trades`) against the design reference.

## Part 1:

## 1a. Component review

The page title, status filter, trades table, status badges and base styles. Write it the way you'd leave comments on a pull request, in your own words. For each issue, it helps to cover:

- where it is
- what you expected from the system, and what the build does instead
- how you found it, if it wasn't on the static screen
- how much it matters: would you block the merge, ticket it as a follow-up, or call it a nit?
- what you did about it: fixed it, deferred it, or would raise it with design

Quote values where you can (px, hex, token names, ms). Group and order the issues however makes sense to you. A few sentences each is plenty.

### Page Title

Comparing the blotter heading "Trades" to the reference's Home page heading "Good morning, Elena Varga", the token used for the text size (`--text-heading-lg` with font size 18px) is inconsistent with the title ramps in the reference (`--text-title` with font size 24px).

Considering the Lattice page in the reference does not include a page heading, the title may not feature in future designs. I'd want to clarify the heading rules with design.

I would request this to be updated as it's a simple fix and prevents incorrect tokens making it into production.

While doing the development work I swapped the token so this was amended in PR 12.

### Status Filter

The status filter is using a segmented control, even though multiple statuses can be selected at once. Also, the counts show the totals of the filtered results, so they drop to zero when other filters are selected.

Looking at the reference, I'd expect the filter here to use token button components, with the selected filters displayed in a chip with a clear button. I'd want to review this with design and follow-up with a change to use a similar filtering approach to the reference Lattice.

The buttons do not currently have a hover state. I'd like to see a hover state added before merging but left as-is for now.

The focus ring is set to 2px #2352db outline in globalStyle.ts, whereas the reference uses the `--focus-ring` token which renders a 2px #181B1A `--fg-default` box-shadow. I would ask that this is updated as part of the wider theme migration. I resolved this during the development work in PR 2.

### Trades Table

Address before merge:

- The rows are 48px high using token `--row-tall`, compared with 40px in reference Lattice which uses token `--row-lg`. This was updated during development in PR 11.
- The skeleton is barely visible, does not use the `--skeleton` tokens. Its row heights do not match the blotter which causes a visible jump after the data loads. I'd like the tokens used and layout matched to the blotter to avoid the jump. Also, the pulse animates left which forces layout updates on every frame. These issues were addressed in PR 10.
- The Trade ID link uses a hard-coded colour #00a88b instead of token `--fg-link`. Resolved in PR 11.
- The row hover uses a 300ms with ease-in transition which feels sluggish when hovering. In the reference the hover state uses a 110ms background-color transition using tokens `--duration-quick` and `--easing-standard`. This was updated in PR 11.
- The click to open the detail is restricted to the Trade ID link. The entire rows should be clickable to open the detail. Addressed in PR 11.

Merge and follow-up:

- On smaller viewports the text wraps onto multiple lines. I'd like to see a horizontal scrollbar when the content is unable to fit within the available width.
- The table headers are not sticky.
- The text in the Notional column is left-aligned, but the reference amounts are right-aligned. Notional should use tabular numbers.
- Clicking the table headings should order the rows by column, and display an arrow icon indicating whether the order is ascending or descending.

### Status Badges

The blotter's in-table status tags use coloured pills with a full (999px) radius. The reference's in-table status tags have a transparent background, an outline and a 6px radius and use `--fg-secondary` text for every status. The in-table badges should use the same outlined variant. But note - we should still use the subtle coloured variants in the details header.

I would request a change, as it affects the legibility of the tables.

I resolved this during development in PR 7.

### Base Styles

Primary buttons such as the drawer's "Send" should use token `--brand-control` for background. I updated this in PR 2.

The focus ring mentioned in status filter was also off theme and was fixed in PR 2.

Background body colour uses `--bg-subtle` whereas the reference background uses `--bg-sunken`. I would address this when applying the theme more widely.

Page scroll handling not set - currently the page uses a default body scroll, whereas the reference sets `html, body { height: 100% }` and `body { overflow: hidden }`, with each panel handling its own scroll.

### Bugs and Performance

Claude produced a list of bugs and suggested performance updates (list below written by claude).

- PersistGate blanked the page (PR 10). PersistGate loading={null} rendered nothing until saved state loaded, which threw away the server HTML. Saved state now loads after the first render, and the /trades server HTML went from 19KB with no content to 35KB with the page.
- Hydration mismatch (PR 10). The styled-components registry had enableVendorPrefixes on the server only, so server and client class names differed. PersistGate had hidden this. Removing the server-only prefixing made the class names match.
- Assistant WebSocket opened on every page load (PR 10). It now connects the first time the drawer opens, and stays connected so the conversation survives closing the drawer.
- Number formatter rebuilt per row (PR 10). formatNotional created a new Intl.NumberFormat for every cell on every render. Formatters are now cached per currency, with the same output.
- Skeleton (PR 10, rows set to 40px in PR 11). It animated left, which meant layout work every frame. It ignored the --skeleton-\* tokens, was nearly invisible, and its rows didn't match the table, so the page jumped when data arrived. Now it's token-based, fades opacity only, and matches the table's frame, header and row height.
- Saved notes didn't appear (PR 1). Saving refreshed the trade list but not the trade's detail data. Both refresh now, and a test covers it.
- No saving state on notes (PR 1). The button now disables and reads "Saving..." while a note saves, and a second click is ignored.
- Notional had no currency (PR 1). The detail page now formats it with the trade's currency, as the table does.
- 404 showed a blank page (PR 1). Not-found and load errors now show a message with the back link.
- Long email subjects caused sideways scroll (PR 5). Subjects wrap, and the columns stack on narrow screens.
- Developer error text (PR 13). The trades list and trade detail errors told users to check the API on localhost. Both now show user-facing copy and a "Try again" button.

These issues were resolved.

## 1b. Closing the gap

I'd first apply the tokens to the components still using the old theme as this completes the theme migration and we can then remove the temporary theme file. Then add the logo in the header and apply background colours - `--bg-sunken` for the document and `--bg-default` for panels.

I would then update the layout so we are no longer using a 1200px max-width and are instead using a full screen treatment.

I would then want to replace the segmented-control component used for the filters, as the segmented control does not seem appropriate for the use-case and conflicts with the reference Lattice.

I'd then address the layout in more detail such as responsive work to support a range of viewports, and panel scroll behaviour. This would give me what I needed to implement the sticky headers in the blotter table so I would address that next.

I would ask design:

- Does the blotter need a page heading?
- Can they clarify how we should handle multi-select filters for the blotter?
- How they intend to handle the blotter layout across different viewports.

## The system itself

- No icon set or Icon primitive (the back arrow was styled with inline SVG).
- Unused legacy primitives - Card, Dialog and Spinner have no callers.
- There is no skeleton component, even though the skeleton tokens exist.
- The drawer and Dialog shadows are hard-coded instead of using `--elevation-*`.
- There's no page head and no full-height shell with its own scroll.
- There's no chip filter, control bar or table component. The reference table has a sticky header, tabular numbers, truncation and density.
- No layout token for column breakpoints - `--measure-tight` was used as a temporary measure when handling the detail page columns.
- Text input focus needs a custom script to handle focus styling.
- Noticed that `--fg-link` fails contrast test against white (result about 3.0:1 against the 4.5:1 that AA requires).

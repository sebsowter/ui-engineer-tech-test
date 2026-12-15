# AI usage

## Delegated

I divided the delegations into areas of concern.

Bug audit and fixes concerning trade detail view. After some reporting and recommendations I delegated a group of fixes to Claude to address them in one PR. This resolved an issue where the notes were not appearing in the UI after saving, a missing saving state, the loading and error states, and missing notional currency. I tested the forms manually and checked the tests pass.

Apply tokens to primitives used by the trade details and replace the global focus ring. I tested these changes by comparing against the reference, tabbing across elements and inspecting elements.

Migrate the trade details header and meta data. Compared styles against the `<h1>` title in Home by inspecting the element.

Email thread migration and amendments, including newest first and older emails collapsed. Referred to Lattice detail panel to compare the result and checked the tests pass.

Migration of Notes section, with "Save note" disabled when empty. Referred to Lattice detail panel to compare the result and checked the tests pass.

Replace the back link icon with an SVG. Validated the results by comparing screenshots.

Update the Blotter row interactions. Compared result to Lattice and inspected elements.

Resolve skeleton loader problems. I tested the loaders with throttling in Chrome before and after updates were made.

PRs were checked with vitest and tsc, browser measurements compared against reference.html and all PRs were manually reviewed.

[All PRs](https://github.com/sebsowter/ui-engineer-tech-test/pulls?q=is%3Apr+state%3Aclosed)

## Overrode

While migrating the "Back to trades" link Claude created a new primitive Link component. It made sense as there isn't an existing Link primitive in the project or link variant in the button. But I felt introducing new primitives was widening the scope of the task so I asked Claude to back track on that and update the in-component Back styles instead.

Claude initially kept the leftwards arrow (←) for the icon in the link, and placed the back link on the grey background. I found an example of a back link in the Add context panel. After comparing I asked Claude to move the back link into the white panel and replace the leftwards arrow with either the existing icon if present or use an inline SVG copied from the reference. Claude created an SVG and I compared screenshots of the two buttons to check they aligned.

When migrating the status badges Claude initially used the subtle filled variant across both the Blotter table and the detail view. I pointed out that the Lattice badges in the reference use an outlined variant with no fill so the Blotter should match.

At one stage Claude suggested we complete the full theme migration - apply the tokens to all used primitives, remove the unused primitives, and remove the temporary theme file. I pushed back on that as it again widens the scope of the task and removes work that is part of the 1a review. The full migration felt more appropriate as a follow-up.

## Misled

I asked Claude to measure the Blotter status badges against the reference and check the tokens used. Claude compared against the Home badges then claimed they matched, even though the Blotter was still using filled badges and I had previously mentioned they should use the outlined variant earlier in the conversation. I compared the Blotter against Lattice, asked Claude to match against both variants and adjusted it, which perhaps cost a few minutes.

## Next time

I drafted my AUDIT.md before getting Claude involved. I had to recontextualise Claude that the AUDIT.md content was partly from the repo and partly my own draft text. I'd give Claude context of the raw repo first, and then introduce my draft text.

Establish naming conventions at the start of the conversation or in project context - what I am referring to when I say "blotter", "lattice", "home" etc.

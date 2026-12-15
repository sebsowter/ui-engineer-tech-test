# AI usage

> **Write this file yourself, in your own words.** No AI drafting, rewriting or polishing; a spellchecker is fine. See the AI policy in `BRIEF.md`.

This is a key part of the submission that we read closely. Remember ...

> **We are not testing whether you used AI. We are testing how you directed it.**

Keep each bullet specific. "I used Cursor for 40% of the code" is not useful. "I asked Cursor to migrate the emails panel; it matched the colours but hard-coded the spacing; I swapped in the spacing tokens and measured the result against the reference in DevTools" is.

AI tools can't see what you see. Tell us how you checked their visual claims: DevTools measurements, screenshots side by side with the reference, the Performance panel.

-

## Delegated

What I delegated and gave to AI to implement wholesale, and how I checked the result. 1–2 sentences each.

I divided the delegations into areas of concern.

Bug audit and fixes concerning trade detail view. After some reporting and recommendations I delegated a group of fixes to claude to address them in one PR. This resolved an issue where the notes were not appearing in the UI after saving, missing saving state, the loading and error states and missing notional currency. I tested the forms manually.

Apply tokens to primitives used by the trade details and replace the global focus ring. I tested these changes by comparing against the reference and tabbing across elements.

Migrate the trade details header and meta data. Compared styles against the `<h1>` title in Home by inspecting the element.

Email thread migration and amendments, including newest first and older emails collapsed. Referred to Lattice detail panel to compare the result.

Migration of Notes section, with Submit disabled when empty. Referred to Lattice detail panel to compare the result.

Delegated a task to replace the back link icon with an SVG and validated the results by comparing screenshots.

A task to update the blotter row interactions. And a task to resolve some problems with the skeleton loaders. I tested the loaders with throttling in Chrome before and after updates were made.

PRs were checked with vitest and tsc, browser measurements compared against reference.html and manually reviewed.

[all PRs, including closed ones](https://github.com/sebsowter/ui-engineer-tech-test/pulls?q=is%3Apr+state%3Aclosed)

-

## Overrode (this is important to us)

Where I rejected or reworked AI output. For each: include what it suggested, what I did instead, and why. Be specific: values beat adjectives. Include any time it said something matched the reference and it didn't.

While migrating the "Back to trades" link claude created a new primitive Link component. It made sense as there isn't an existing Link primitive in the project or link variant in the button. I felt that introducing new primitives was widening the scope of the task so I asked claude to back track on that and update the in-component Back styles instead.

Claude initially kept the leftwards arrow (←) for the icon in the link, which didn't look professional. I found an example of a back link in the Add context panel. After comparing I asked claude to replace the leftwards arrow with either the existing icon if present or use an inline SVG copied from the reference. Claude created an SVG and I compared screengrabs of the two buttons to check they aligned.

When migrating the status badges claude initially used the subtle filled variant across both the blotter table and the detail view. I pointed out that the Lattice badges in the reference use an outlined variant with no fill so the blotter should match.

At one stage claude suggested we complete the full theme migration - apply the tokens to all used primitives, remove the unused primitives, and remove the temporary theme file. I pushed back on this as it again widens the scope of the task and removes work that is part of the 1a review. This felt more appropriate as a follow-up.

-

## Misled

Where AI led me down a wrong path before I caught it, for example a token that doesn't exist in `tokens.css`, a match it claimed without rendering anything, or a library the brief rules out. How I noticed. Roughly what it cost me in terms of time.

I asked claude to measure the status badges against the reference and check the tokens used. Claude compared against the Home badges then claimed they matched, even though the blotter was still using filled badges and I had previously mentioned they should use the outlined variant earlier in the conversation. I compared the blotter against Lattice, asked claude to match against both variants and adjusted it, which perhaps cost a few minutes.

-

## Next time

Things I'd do differently on my next AI-assisted task, based on what I've learned from working on this test.

I drafted my AUDIT.md before getting claude involved. And I had to recontextualise claude that the content was partly from the repo and partly my own draft text. I'd give claude context of the raw repo first, and then introduce my draft text.

Establish some naming conventions at the start of the conversation or in project context - what I am referring to when I say "blotter", "lattice", "home" etc.

-

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary — Colorado's watchdogs.** Journalists (often at shrinking or under-resourced newsrooms), lawyers, nonprofits, and independent researchers who have a data problem they can't solve alone: a folder of PDFs, a dataset that vanished from an agency site, files that won't join, an analysis to check before publication, a chart a general reader must understand, or thousands of records to make sense of. They arrive with a deadline or a case, not a curiosity, and need to recognize their problem, trust the lab, and ask for help. When audiences' needs conflict, this job wins.

**Within that audience — sources and whistleblowers.** People holding sensitive material who need to know, before they send anything, whether they can trust the lab and which channel is safe. Their job is risk assessment, done quietly.

**Secondary audiences**, each served by its own section rather than by the site as a whole: students and researchers deciding whether to join (undergraduate, graduate, visiting); partner organizations and funders evaluating the lab; and the wider public-data community looking for datasets, guides, and open-source tools to reuse.

## Product Purpose

CUPIDS Lab (the University of Colorado Public Interest Data Science Laboratory, Boulder) exists because two things are failing at once: the public datasets democratic oversight runs on are being removed, altered, and restricted, and the newsrooms and watchdogs who turned that data into accountability are being hollowed out. The lab answers both with three kinds of work running together: rescuing at-risk public data into durable, documented, open archives; building technical capacity for watchdogs through a pro-bono help desk; and training cross-disciplinary student teams who do that work for real stakes. The website is the lab's front door for all of it, and publishes the Arrow newsletter.

Success over the next year, all four counted: watchdogs find the help desk and send requests (email or secure channels); people find, use, and cite the archive, guides, and agent skills; students and researchers apply to join; and partner organizations and funders reach out.

## Positioning

A named, accountable university lab that gives watchdogs technical help for free, and keeps its sensitive disclosure infrastructure deliberately off its own university's IT. It is civic infrastructure with a stated purpose, not neutral tooling, and its claims are checkable: methods, code, and the website itself are open source. Its lineage, the COLUMN Lab's computational social science on the open web, is the reason it exists: methods built to study an information commons, now redirected to defend public data as that commons is enclosed.

## Operating Context

- **Requesting help:** a watchdog recognizes their problem among eight plain-language help scenarios on Get Involved (from getting data off a website or out of PDFs to testing a pattern, mapping connections, or making a map), reads the scenario page and its outline of what an engagement looks like, then emails the help desk using that page's "what to include" checklist, or uses the secure channels on Policies for anything sensitive. Requests are plain email to the lab (no form service); secure contact (email with PGP, secure file drop, Signal) is listed separately with an explicit warning not to use web forms for sensitive material, and some channels are still marked "on request / to be configured."
- **Evaluating trust:** a source reads Policies (security by design, disclosure infrastructure off CU IT, source protection, honest limits, responsible disclosure) before making contact.
- **Using outputs:** visitors browse Resources (archive, data documentation guides, tooling and code, tutorials), cite datasets, and clone the lab's MIT-licensed agent skills (data-liberation-skill, data-project-skill) into their own AI coding tools.
- **Following the work:** the Arrow newsletter (issues with a kind and number, linked author bylines, RSS feed) and a subscribe form.
- **Joining or funding:** Get Involved lists graduate, visiting, and undergraduate researcher roles, plus partner and funder pathways (funders work through CU Advancement).
- **Maintaining the site:** a small academic team edits Markdown and YAML; people are referenced by slug; changes ship through pull requests with CI (build and link check) to GitHub Pages.

## Capabilities and Constraints

- **Static Jekyll 4 site** on GitHub Pages, built by GitHub Actions with custom Liquid plugins. Content is data (Markdown + YAML, collections for projects, people, partners, resources, and Arrow issues); presentation lives in layouts, components, and filters. Shared values have exactly one home, and people are single-sourced in `_people`. See `AGENTS.md`.
- **No third-party requests from the site**: no form service, CDNs, analytics, external fonts, or third-party scripts. This is a privacy and source-protection commitment, not a performance preference.
- **Requests** are plain email: Each Get Involved child page shows the lab address (`email` in `_config.yml`) with a checklist of what to include for that ask, and Get Involved ends with a general one. The Arrow subscribe form opens the visitor's own email app. Email is never the channel for sensitive material.
- **Terminology:** "public interest" is always two words, never hyphenated, even as a modifier (linted site-wide; rules in `_data/style.yml`); "the help desk" or "the desk"; "watchdogs" for journalists, lawyers, and nonprofits; "the Arrow" for the newsletter; "agent skills" for the open-source AI tooling; "at-risk public data"; "public interest data science."
- **Undecided or still being built:** researcher funding, stipend, and compensation details ("to be confirmed"); the three advisor seats ("to be announced"); several secure channels ("on request / to be configured"); the dataset archive (no datasets listed yet); placeholder project cards and featured-project visual.

## Brand Commitments

- **Name:** CUPIDS Lab, written in full as the University of Colorado Public Interest Data Science Laboratory. The Cupid conceit (matchmaking data with democracy, and expertise with the people who need it) is deliberate and may be playful; the work it describes is not.
- **Identity:** the folder-with-arrow mark and the brand system defined in `_data/brand.yml` and generated by `script/generate-brand.rb` are binding. Edit them there, never by hand-copying values.
- **Voice:** plain-language, direct, civic, and unapologetic about having a purpose. It names what is being lost, says what the lab can and can't promise, and keeps responsible-AI caveats up front. A little matchmaker wit is welcome ("Let Cupid play matchmaker"); hype, jargon, and vague reassurance are not.
- **Disclosure:** the site states that it was built with Claude (Claude Design and Claude Code), and the lab says publicly where AI is used and how it is checked.

## Evidence on Hand

- **Recognition and partnership:** the 2026 de Castro Research and Creative Work Award (CMDI) seeding the CUPIDS–Center for Environmental Journalism collaboration (`content/_arrow/2026-06-16-de-castro-award.md`, `content/_partners/center-environmental-journalism.md`).
- **People:** director Brian C. Keegan (Associate Professor, Information Science, CU Boulder) and Hong Tien Vu (Director, CEJ) in `content/_people/`; the COLUMN Lab lineage and its named researchers and alumni on the About page.
- **The moment:** sourced decline figures in the About and help-desk prose (half of Colorado's newspaper journalists lost since 2005; hundreds of federal datasets removed or restricted since 2025) and the removed / at-risk dataset ledger in `_data/moment.yml`.
- **Open-source work:** the CUPIDS-Lab GitHub organization, including the two MIT-licensed agent skills; the Arrow manifesto "What is public interest data science?".
- **Absent, and not to be fabricated:** testimonials or quotes from served watchdogs, help-desk case outcomes, request or usage counts, archived-dataset counts, named funders, researcher stipend amounts, and advisor names. Two Arrow pieces (ozone, reservoir data) are unpublished drafts and are not evidence yet.

## Product Principles

1. **The watchdog's problem comes first.** Lead with the job a journalist, lawyer, or nonprofit is trying to get done, in their words, and make asking for help the shortest path on the site.
2. **Earn trust by being checkable.** Prefer verifiable specifics (open code, named people, stated limits) over assurances; say plainly what isn't built yet.
3. **Protect the people who come to us.** Source safety outranks convenience, conversion, and polish: no third-party requests, sensitive channels separated from ordinary email, no collecting what isn't needed.
4. **Purpose, stated plainly.** This is civic infrastructure with a point of view; the urgency is real and sourced, never manufactured.
5. **Built to outlast.** Durable, documented, reproducible, and maintainable by a small academic team editing data, not markup.

## Accessibility & Inclusion

Target: **WCAG 2.2 AA** across the site. The audience includes the general public, users on older or low-bandwidth devices, and people in stressful circumstances (sources, reporters on deadline), so clarity and plain language matter alongside conformance. Motion-heavy elements (the hero network animation) must respect reduced-motion preferences, and the help-desk and secure-contact paths must be fully keyboard- and screen-reader-operable.

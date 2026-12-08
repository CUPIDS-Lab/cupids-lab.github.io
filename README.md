# CUPIDS Lab website

This repository is the source for [www.cupids-lab.org](https://www.cupids-lab.org), the website of the University of Colorado Public Interest Data Science Laboratory. The lab rescues at-risk public data, runs a free help desk for Colorado's journalists, lawyers, and nonprofits, and trains student teams to do that work.

All of the site's words live in plain Markdown and YAML files. You don't need to install anything or know HTML to change it: edit a file, open a pull request, and the site rebuilds itself once the change is merged.

## Find the file behind a page

Each page on the site comes from one file in `content/_pages/`. Pages that list items (projects, people, Arrow issues, resources) also pull one file per item from a matching folder.

| Page | Address | Page file | Items listed on it |
|---|---|---|---|
| Home | `/` | `content/_pages/index.md` | the featured project in `content/_projects/` |
| About | `/about/` | `content/_pages/about.md` | |
| Projects | `/projects/` | `content/_pages/projects.md` | `content/_projects/` |
| People | `/people/` | `content/_pages/people.md` | `content/_people/`, `content/_partners/` |
| The Arrow (newsletter) | `/arrow/` | `content/_pages/arrow.md` | `content/_arrow/` |
| Resources | `/resources/` | `content/_pages/resources.md` | `content/_resources/` |
| Get involved | `/get-involved/` | `content/_pages/get-involved/index.md` | links to the other pages in that folder |
| Help desk requests | `/get-involved/help/…` | `content/_pages/get-involved/help/` | |
| Policies | `/policies/` | `content/_pages/policies.md` | |

A file's name doesn't set its address. The `permalink:` line at the top of each page file does, so search for the address if you can't find a page.

## Common tasks

| To… | Edit or add… |
|---|---|
| Fix wording on a page | that page's file (see the table above) |
| Add or update a person | a file in `content/_people/` named for the person, e.g. `jane-doe.md`, with a headshot in `assets/img/headshots/` |
| Add a project | a file in `content/_projects/` |
| Publish an Arrow issue | a file in `content/_arrow/` named `YYYY-MM-DD-short-title.md`; copy `2026-05-15-example-ozone.md` to start |
| Add a resource or guide | a file in `content/_resources/` |
| Add a partner organization | a file in `content/_partners/` |
| Change a help desk request page | its file in `content/_pages/get-involved/help/` |
| Change the lab's email address, tagline, or mission | `_config.yml` |
| Change the menu or footer links | `_data/navigation.yml` |
| Change the secure contact channels | `_data/contact.yml` |
| Change the About page FAQ or the at-risk data list | `_data/faq.yml` · `_data/moment.yml` |
| Change the home page's three pillars | `_data/pillars.yml` |
| Add a dataset to the archive | `_data/archive.yml` |
| Add a photo to a project or Arrow card | resize it into `assets/img/photos/`, then add `cover:` (and `image:` for link previews) to the item's file; see AGENTS.md |
| Change brand colors or the logo | `_data/brand.yml` and `assets/brand/seed/` (see AGENTS.md) |

The easiest way to start a new item is to copy an existing file in the same folder and change its contents. The block between the `---` lines at the top holds the item's details (title, summary, category); the text below it is the body.

## How a change goes live

1. Edit the file on GitHub (the pencil icon) or on your own branch.
2. Open a pull request. Automatic checks confirm the site still builds, its links work, and the text follows the house style.
3. When the checks pass and the pull request is merged into `main`, the site updates within a few minutes.

If a check fails, open its details on the pull request. The message names the file and line to fix.

## House rules

- **Refer to people by their file name.** Write `{% person brian-keegan %}` in text and list authors as `brian-keegan`, not by typing a name. The site fills in the current name and link, and an unknown name stops the build so mistakes don't reach the site.
- **"Public interest" is two words, never hyphenated.** The checks enforce this.
- **Write each paragraph on one line.** Leave a blank line between paragraphs.
- **Don't add outside services.** No third-party scripts, fonts, analytics, or forms. The site makes no requests to other sites, which protects the sources who contact the lab.
- **Sensitive material never goes by email.** The secure channels are listed on the Policies page.

## Repository map

```
content/      All site content: pages and the collections listed above
_data/        Shared lists and settings (navigation, contacts, FAQ, brand, …)
_config.yml   Site title, tagline, mission, and email address
_layouts/     Page templates
_includes/    Reusable page pieces (cards, email cards, the subscribe form, …)
assets/       Images, headshots, fonts, styles, scripts, and brand artwork
docs/         Background on who the site serves and how it should look
tools/        Code that builds the site and checks its style
.github/      The automatic checks and deployment
```

## Further reading

- [`docs/PRODUCT.md`](docs/PRODUCT.md) covers who the site serves, what it's for, and the principles behind it.
- [`docs/DESIGN.md`](docs/DESIGN.md) covers the visual system: colors, type, components, and what to avoid.
- [`AGENTS.md`](AGENTS.md) is the technical reference for templates, filters, brand asset generation, and the build. It's written for coding agents but useful to anyone changing how the site works.

## License

Site code is under the [`LICENSE`](LICENSE) in this repository. The bundled fonts are under the SIL Open Font License (see `assets/fonts/`).

# cupids-lab.github.io

**CUPIDS Lab** — the University of Colorado Public Interest Data Science Laboratory. We preserve the data democracy depends on: archiving at-risk public datasets, building data infrastructure, sharing resources, and matching technical capacity with the journalists and civic groups who need it.

A static [Jekyll](https://jekyllrb.com) site deployed to GitHub Pages — dark, data-forward design (IBM Plex Mono + Public Sans, black + CU gold) with the CUPIDS "folder with arrow" motif — data, stored in folders and pierced open by Cupid's golden arrow — threaded throughout.

---

## How it's built

Content lives in **Markdown + YAML**; presentation lives in **layouts, component includes, and Liquid filters**. No page is hand-written HTML, and shared values live in exactly one place.

```
_config.yml            Site identity: title, tagline (hero headline),
                       hero_lead, description (SEO), mission, location
content/_pages/        site pages (each sets its own permalink); a section with
                       child pages is a folder (get-involved/, + help/), the
                       rest are flat files
content/_arrow/*.md    the Arrow — one Markdown file per issue
content/_projects/ _people/ _partners/ _resources/
                       collections — one file per item; each gets a child page,
                       linked from its parent
_data/*.yml            reference data: people groups, Arrow kinds, datasets
                       (archive), pillars, focus areas, navigation, contact,
                       brand, requests, style rules
_layouts/              default · home · page (section dispatcher) · arrow ·
                       detail (collection item)
_includes/components/  card, card_grid, placeholder_grid/panel, chips, cta,
                       director, archive_table, hero, index_list, email_request,
                       secure_contact, person_card, faq, moment, subscribe
assets/                self-hosted fonts, CSS, JS, generated brand assets
docs/                  PRODUCT.md and DESIGN.md (design records, not built)
tools/                 not built: plugins/cupids.rb (custom Liquid filters,
                       Jekyll's plugins_dir), brand generator, PNG rasterizer,
                       style lint, npm files
```

### Pages are data, not markup

Every page selects a layout and declares its content in front matter; its Markdown body becomes the hero lead, and `sections:` compose the rest from components. A section's data is inline (`items:`), pulled from `_data` via a dotted `data:` path (resolved by `site_data`), or pulled from a collection via `name:`.

Section `type`s: `cards`, `collection`, `chips`, `archive`, `director`, `roster`, `cta`, `arrow_list`, `subscribe`, `request`, `index`.

The **home** page is special: its hero (`tagline` + `hero_lead`) and `mission` come from `_config.yml` (with `description` as the separate SEO description), and its featured block is inherited from the `_projects` doc marked `featured: true` — so none of that is duplicated in `index.md`.

### Liquid filters ("converters") — `tools/plugins/cupids.rb`

Computed design rules are abstracted into filters so templates stay declarative: `accent_color` (tag → accent), `bullet_color`, `tone_class`, `site_data` (dotted path into `_data`), `smart_url`, `static_exists` (true when a referenced static asset is present), `arrow_cards`, `collection_cards`.

> Custom plugins run because the site builds via GitHub Actions (not the legacy `github-pages` gem). Keep deploying through the included workflow.

---

## Editing content

| To change… | Edit… |
|---|---|
| Site identity (hero, mission, description, location) | `_config.yml` |
| A page's intro / sections | that page's file in `content/_pages/` |
| A project / person / resource (each has a child page) | add/edit a file in `content/_projects/`, `_people/`, `_partners/`, `_resources/` |
| The featured project (home + projects page) | the `_projects` doc with `featured: true` (`content/_projects/cej.md`) |
| The director block | the `_people` doc with `category: director` |
| People groups on the People page | `_data/people_groups.yml` |
| Research focus areas · home pillars · navigation | `_data/focus_areas.yml` · `_data/pillars.yml` · `_data/navigation.yml` |
| Secure-contact channels | `_data/contact.yml` |
| Brand metadata | `_data/brand.yml` (then regenerate — see below) |
| An Arrow issue | add a file to `content/_arrow/` |

Collection items each render a **child page** (`/projects/<name>/`, etc.) and appear as linked cards on the parent. An item flagged `featured: true` is shown via the parent's bespoke block and omitted from the grid.

### Placeholders are data-driven

The **projects grid**, **Arrow list**, and **public data archive** render on-brand placeholder tiles while their source has no entries, and fill in automatically when you add content — no template changes. Add a `content/_projects/*.md` file, publish a `content/_arrow/*.md` issue (`published: true`), or add rows under `datasets:` in `_data/archive.yml`. (`content/_arrow/2026-05-15-example-ozone.md` is an unpublished template to copy.)

---

## Brand assets

`_data/brand.yml` is the single source of truth for the brand (the "folder with arrow" motif + the color-folder palette). Regenerate the SVG/PNG assets in `assets/brand/` with:

```bash
npm --prefix tools install         # once, for the PNG rasterizer (headless Chrome)
npm --prefix tools run brand:all   # ruby tools/generate-brand.rb && node tools/rasterize.mjs
```

See `AGENTS.md` for the full brand spec. We render emoji via open-licensed fonts (Noto Color Emoji for PNGs) and never bundle proprietary artwork.

## Local development

```bash
bundle install
bundle exec jekyll serve            # http://localhost:4000

bundle exec jekyll build
LANG=C.UTF-8 bundle exec htmlproofer ./_site \
  --disable-external --allow-hash-href --ignore-empty-alt --no-enforce-https
```

## Performance & privacy

No external CDN / font / API requests — everything is same-origin. Fonts are self-hosted (IBM Plex Mono + Public Sans, OFL, latin `woff2`) via `@font-face` with `font-display: swap`. The hero color-folder network (an SI "spread" simulation, where Cupid's gold "opens" the folders) is hand-written vanilla JS in `assets/js/cupids.js`, and all animation is disabled under `prefers-reduced-motion`.

## Requests and forms

There is no form service and no request form. Each Get Involved child page sets a `request:` block in front matter (a heading and a "What to include" checklist), shown with the lab's address and a copy button; Get Involved ends with a general card from `_data/requests.yml`. Secure channels live on the Policies page. The Arrow subscribe form opens the visitor's own email app. Everything goes to `email` in `_config.yml`:

```yaml
email: brian.keegan+cupids@colorado.edu
```

## Deployment (GitHub Pages)

Deployed by GitHub Actions. **One-time setup:** Settings → Pages → Build and deployment → Source = **GitHub Actions**. `.github/workflows/ci.yml` builds and link-checks every push/PR; `.github/workflows/pages.yml` builds and deploys on pushes to `main`.

## License

Site code under [`LICENSE`](LICENSE). Bundled fonts under the SIL Open Font License (see `assets/fonts/`).

Matchmaking data &amp; democracy — made with 📂 in Boulder.

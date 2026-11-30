# papercut

papercut is a monochrome Hugo theme with editorial typography and a clean, card-based layout.

## Quick start

1. Add the theme folder to your Hugo project:

```bash
themes/papercut
```

2. Update `hugo.toml`:

```toml
theme = "papercut"

[params]
  tagline = "This is an example tagline"
  author = "papercut"
  fallbackImage = "/images/papercut-fallback.svg"

[menu]
  [[menu.main]]
    name = "About"
    url = "/about/"
    weight = 1
  [[menu.main]]
    name = "Projects"
    url = "/projects/"
    weight = 2
  [[menu.main]]
    name = "Blog"
    url = "/posts/"
    weight = 3

[taxonomies]
  tag = "tags"
  category = "categories"

[markup]
  [markup.highlight]
    codeFences = true
    guessSyntax = true
    lineNos = false
    lineNumbersInTable = false
    noClasses = false
    style = "catppuccin-latte"
```

3. Create content with front matter:

```bash
hugo new posts/hello-world.md
```

## Optional params

- `params.tagline`: short line above the site title on the home page (overridden by `eyebrow` in `content/_index.md`)
- `params.logo`: path to a logo in `assets/` shown in the navbar instead of the site title; SVGs are inlined so `currentColor` follows the theme
- `params.author`: used in the footer
- `params.avatar`: path to a square avatar image
- `params.fallbackImage`: site-wide fallback image for social previews and project covers (default `/images/papercut-fallback.svg`; `fallback_image` also works)
- `params.announcement`: optional announcement block on the home page
- `params.social`: list of social links (name, url)
- `params.copyright`: custom footer copyright text
- `params.readingProgress`: show a reading progress bar along the bottom of the sticky header on post pages (default `true`; `reading_progress` also works)

## Customization hooks

Customize the theme from your site without editing it:

- `assets/css/custom.css`: appended to the end of the theme stylesheet bundle (same fingerprinted file), so its rules can override theme styles. Theme tokens such as `var(--fg)` and `var(--header-title)` are available.
- `layouts/partials/custom/head.html`: rendered at the end of `<head>` on every page, with the page as context. Use it for extra `<link>`, `<meta>`, or `<script>` tags.

## Front matter

- Home page (`content/_index.md`): `title`, `eyebrow`, and `description` set the home hero, falling back to the site title, `params.tagline`, and `params.description`
- Single pages: `metadata = "false"` hides the date line, `metadata = "custom"` replaces it with `custom_metadata`
- `params.showLastUpdated`: show/hide the `Updated <date>` label on single post pages (default `false`; `show_last_updated` also works)
- Single pages: `readingProgress = false` hides the reading progress bar on that page, `readingProgress = true` shows it even on non-post pages or when `params.readingProgress` is `false` (`reading_progress` also works)

## Search

papercut provides a real-time floating search window and a dedicated search page with type, tag, and category filters. Search is powered by FlexSearch and lazily builds weighted browser indexes for titles, descriptions, page text, sections, tags, and categories.

Configure FlexSearch in `hugo.yaml`:

```yaml
params:
  search:
    enable: true
    type: flexsearch
    flexsearch:
      # content | summary | heading | title
      index: content
      # full | forward | reverse | strict
      tokenize: forward
      version: "0.8.143"
```

`content` indexes full page text, `summary` indexes the Hugo summary, `heading` indexes level-one and level-two headings, and `title` omits body text. Titles and taxonomy metadata remain searchable in every mode.

The runtime defaults to `https://cdn.jsdelivr.net/npm/flexsearch@<version>/dist/flexsearch.bundle.min.js`. Set `params.search.flexsearch.base` to use another remote distribution directory, or set `params.search.flexsearch.js` to a complete remote URL or a local path such as `js/vendor/flexsearch.bundle.min.js` under `static/`.

Create `content/search/_index.md` so the dedicated `/search/` route is available:

```toml
+++
title = "Search"
+++

Search across posts and pages, then narrow the results with filters.
```

Search URLs are shareable. For example, `/search/?q=hugo&type=posts&tag=docs&category=guides` restores both the query and selected filters. Set `excludeSearch = true` in a page's front matter to omit it from the index. The existing `searchExclude = true` spelling is also supported.

Post front matter:

- `lastmod`: optional last-updated timestamp for posts; when it differs from `date` (by day), papercut shows an `Updated <date>` label on single post pages

## Archives

Create `content/archives/_index.md` for the `/archives/` route. Entries are grouped by year, each year heading shows its entry count, and a jump-to-year nav appears in the header card once there is more than one year.

By default the archive lists the `posts` section, falling back to every section except `search` when there is no `posts` section. Point it at other sections with site config:

```yaml
params:
  archives:
    sections: ["notes", "essays"]
```

Or per page, in `content/archives/_index.md` front matter (this wins over the site setting):

```toml
sections = ["notes", "essays"]
```

Set `excludeArchives = true` in a page's front matter to omit it from the archive; the `archiveExclude = true` spelling also works.

About page avatar (optional): add this to `content/about/index.md` front matter:

```toml
avatar = "/images/avatar.svg"
avatar_alt = "Portrait of the author"
```

Project cover framing (optional): add these to `content/projects/*.md` front matter:

```toml
cover = "/images/project-cover.jpg"
coverScale = 1.12
coverOffsetY = "12px"
coverOffsetX = "50%"
```

- `coverScale`: zoom amount (default `1`)
- `coverOffsetY`: vertical focal offset (accepts CSS lengths/percentages, e.g. `"12px"`, `"55%"`)
- `coverOffsetX`: horizontal focal offset (default `"50%"`)
- When `cover` is not set, papercut uses `params.fallbackImage` (or `/images/papercut-fallback.svg`)
- Snake case variants are also supported: `cover_scale`, `cover_offset_y`, `cover_offset_x`

Window-style covers (optional): use a plain screenshot as `cover` and let papercut draw it as an app window, with rounded corners, a hairline border, and a drop shadow, anchored to the top of the card:

```toml
cover = "/images/my-app.png"
coverStyle = "window"
```

- Set `params.projectCoverStyle = "window"` to make it the default for every project; a page can opt out with `coverStyle = "plain"`
- `coverScale` / `coverOffsetX` / `coverOffsetY` are ignored in window style
- Override the look with the CSS variables `--cover-window-radius`, `--cover-window-border`, and `--cover-window-shadow`
- The fallback image is never drawn as a window
- Snake case variants are also supported: `cover_style`, `project_cover_style`

## Code blocks and syntax highlighting

papercut uses Hugo's built-in Chroma highlighter for fenced code blocks. If your site config already defines `[markup.highlight]`, keep your existing values.

## Frontend build (Tailwind + PostCSS)

papercut uses a compiled Tailwind CSS pipeline through PostCSS (no CDN runtime script).

```bash
npm install
npm run build:css
```

Useful commands:

- `npm run build:css`: production build (Tailwind + Autoprefixer + cssnano) to `assets/css/tailwind.css`
- `npm run watch:css`: development watch build while editing layouts/templates

Theme styles are split into component files in `assets/css/theme/*.css` and concatenated to `/css/theme.css` at build time.

Theme scripts live in `assets/js/*.js` and are concatenated, minified and fingerprinted into a single `/js/papercut.min.<hash>.js` by Hugo (no Node step needed). To override a script from your site, put a file with the same name in your site's `assets/js/`.

When working on theme markup/classes, run Tailwind build before `hugo -s exampleSite`.

## Theme shortcodes

papercut includes a few custom shortcodes inspired by Hugo Narrow:

- `icon`
- `button`
- `links` + `link`
- `callout`
- `notice`
- `cards` + `card`
- `details`
- `steps`

Examples:

```markdown
{{< icon "heart" >}}
{{< icon "github" "class='h-5 w-5' style='color: var(--fg);'" >}}

{{< button text="Read docs" url="/posts/" variant="outline" target="_self" >}}

{{< links cols="2" >}}
  {{< link
    title="Hugo"
    description="The world’s fastest framework for building websites."
    url="https://gohugo.io"
    icon="favicon"
  >}}
  {{< link
    title="Go"
    description="Build simple, secure, and scalable systems."
    url="https://go.dev"
    icon="sparkles"
  >}}
{{< /links >}}

{{< callout type="tip" title="Pro tip" >}}
Use `theme = "papercut"` in your Hugo config.
{{< /callout >}}

{{< notice type="warning" title="Heads up" >}}
Remember to rebuild your site after changing markup config.
{{< /notice >}}

{{< cards cols="2" >}}
  {{< card link="/posts/" title="Docs" icon="file" >}}
  {{< card link="https://github.com/gohugoio/hugo" title="Hugo repo" subtitle="Auto favicon icon" icon="favicon" >}}
  {{< card link="/" title="Image card" subtitle="Remote image" image="https://images.unsplash.com/photo-1482192597420-48125ceb31b8?auto=format&fit=crop&w=1200&q=80" >}}
{{< /cards >}}

{{< cards cols="2" >}}
  {{< card
    link="/"
    title="Processed image card"
    subtitle="Image from assets with Hugo processing"
    image="images/space.jpg"
    method="Resize"
    options="900x q80 webp"
  >}}
{{< /cards >}}

{{< details title="Click to expand" closed="true" >}}
Markdown content can go inside details.
{{< /details >}}

{{< steps >}}
### Step 1
Initialize your site.

### Step 2
Add the theme and start writing.
{{< /steps >}}

{{< steps exclude="true" >}}
### Hidden from ToC
Use this when you want step headings but do not want them listed in the table of contents.
{{< /steps >}}
```

Notes:

- Hugo built-in shortcodes such as `youtube`, `gist`, and `figure` remain available.
- Provider-specific shortcodes like bilibili/tencent are not included in papercut.
- `card` supports `image`, `imageAlt`, `imageStyle`, `method`, and `options` for Hextra-style image cards.
- `card` and `link` support `icon="favicon"` to auto-fetch a favicon from external URLs (with fallback to `<site>/favicon.ico`), built-in icons (for example `icon="folder"`), and direct icon image URLs/paths.
- `steps` headings are included in the on-page ToC by default; set `exclude="true"` to skip a specific steps block.

## Built-in layouts

- Home page with recent posts
- Section list pages
- Single post pages
- Taxonomy list and term pages
- RSS feed link in quick links (when RSS output is enabled)
- 404 page

## Deploy the demo to GitHub Pages

This repo includes a Pages workflow at `.github/workflows/example-site-pages.yml` that builds Tailwind CSS, then builds and publishes `exampleSite`.

1. Push this repository to GitHub.
2. In GitHub, go to `Settings -> Pages` and set the source to `GitHub Actions`.
3. Push to `main` (or run the workflow manually) to deploy.

The workflow builds with:

```bash
hugo --minify -s exampleSite --baseURL "https://<user>.github.io/<repo>/"
```

The deploy URL will be shown in the workflow run under the `deploy` job.

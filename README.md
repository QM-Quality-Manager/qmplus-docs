# QMPlus documentation

Write and review the English and Norwegian Bokmål documentation in this
repository. Hugo Extended 0.107.0 renders the handbooks, tutorials, release
notes and reference articles. English starts at `/` and Bokmål at `/no/`.
The QMPlus reader uses the same public guides and section links.

## Preview locally

Use the repository dependencies in `node_modules`. On a fresh checkout,
`npm ci` installs the locked dependencies and the pinned Hugo Extended binary.
The local server listens on the loopback interface.

```sh
./node_modules/.bin/hugo/hugo server --bind 127.0.0.1 --port 1387 --baseURL http://127.0.0.1:1387/ --disableFastRender --noHTTPCache
```

Open [English](http://127.0.0.1:1387/) or
[Norsk bokmål](http://127.0.0.1:1387/no/). Press **/**, **Ctrl K** or **⌘ K**
to search. Restart the preview if search still uses an earlier index.

For a separate local build with production metadata, use an empty temporary
directory. This leaves an existing preview and its output in place.

```sh
output="$(mktemp -d)"
./node_modules/.bin/hugo/hugo --environment production --minify --baseURL https://docs.qmplus.app/ --destination "$output"
```

## Export for Q Help

To build local copies of the English and Bokmål guides for the QMPlus reader,
set `HUGO_QHELP_REVISION` for one render. This option also works with a
working tree that has local edits. The digest identifies the rendered content.

```sh
output="$(mktemp -d)"
HUGO_QHELP_REVISION="$(git describe --always --dirty --abbrev=40)" \
  ./node_modules/.bin/hugo/hugo --environment production --baseURL https://docs.qmplus.app/ \
  --destination "$output" --noBuildLock
ls "$output/qhelp/"
```

The two files are `en.json` and `no.json`. Regular previews omit them. Keep
the output directory separate from the website. Each article has a source
path, public URL, localized content, and separate hashes for metadata and HTML.
The default ID comes from the source path. To retain it through a move, set
`article_id` to the previous ID in both languages and keep the prior URL as an
alias. For headings that need more context in search, add short alternate
titles keyed by article ID and anchor in `data/sectionSearch.yaml`. Quote the
Bokmål key `"no"` so that YAML keeps it as text. Both site search and the app
use these titles.

Keep the rendered files alongside the two JSON exports when staging a Q Help
edition. Each article lists its local files in `assets` with a site-relative
`path`, SHA-256 hash and byte count. Read the bytes from `$output$path`,
including generated previews, originals, videos, posters and subtitles.
Changing only a file changes the edition digest even when the HTML is identical.
The QMPlus control session can compare these hashes and stage only missing
files. Building the export does not upload content or select an edition.

## Help readers find the right kind of help

The [Diátaxis framework](https://diataxis.fr/) separates learning, doing,
looking up facts and understanding a concept. Keep each article at one
address. A handbook can link to several of these collections.

| Reader’s question | Where to start | How entries are selected |
| --- | --- | --- |
| Can I practise? | `/docs/tutorials/` | Handbook lessons with `tutorial: true`, in chapter order |
| How do I finish this task? | `/docs/tasks/` | Direct links to existing procedures in `data/directories.yaml` |
| What does this setting mean? | `/docs/references/` | Reference articles plus tables and definitions in the same data file |
| Why does this happen? | `/docs/explanation/` | Paired concept articles, each with a concrete example and links to the next task |

The Bokmål equivalents use the same paths under `/no/`. The Q Help export
uses the same destinations. Earlier examples under `docs/tutorials` retain
their URLs and links to current steps. They appear separately from lessons.

## Edit both editions

1. Use matching relative paths under `content/en/` and `content/no/`. A section
   uses `_index.md`. A regular article uses its own Markdown file. Keep link
   targets and stable heading IDs when translating or updating a page.
2. Write a task-based title, a short menu label, a description and localized
   tags and search terms. Preserve the original `date`. Change `lastmod` for a
   substantive edit and `last_reviewed` after comparing a guide with the product.
3. Put guide groups in `data/navigation.yaml`, earlier article labels in
   `data/labels.yaml` and home topics in `data/topics.yaml`. The two languages
   use the same order. Handbook chapters marked `tutorial: true` also appear
   in Tutorials. The home page calculates counts from visible pages.
4. Save screenshots in `assets/images/<guide>/<language>/`. Use the handbook
   image hook or the existing `zoomableImage` shortcode for earlier articles.
   Supply localized alt text or captions and check opening the original.
5. The Reading Lists leader chapters use `layouts/shortcodes/walkthrough.html`
   with the spoken transcript in each chapter. Each language folder in
   `static/videos/reading-lists/` contains the MP4, a poster, WebVTT captions
   and an SRT download. Keep editing projects and audio masters separately.

## Shared design

The source of the Q mark is `applications/homepage/public/assets/logos/q-logo.svg`
in the QMPlus repository. Its local copy is `static/q-logo.svg`. The icon
variants have a light background. The two default share images are
`static/documentation-{en,no}.png`. Handbooks retain their chapter previews.

Use `assets/css/docs.css` for both themes, `layouts/partials/ui/` for shared
components and the header and footer partials for site navigation. Inter
loads from `static/fonts/`. The search template is `assets/js/index.js`.
See [AGENTS.md](AGENTS.md) for individual handbook conventions.

## Links to preserve

The [local migration inventory](planning/site-consolidation.html) records the
pre-migration comparison. The following routes also work under `/no/`.

| Path | Purpose |
| --- | --- |
| `/docs/userguide/inbound_email/` | App Help and inbound mail setup |
| `/docs/references/case_access/` | Ordered access checks and troubleshooting |
| `/docs/references/integration_examples/` | Developer resources |
| `/docs/references/azure_oauth/` | Microsoft Entra ID registration |
| `/docs/tutorials/hidden_fields/` and `/docs/tutorials/workflow/` | Earlier worked examples |
| `/docs/tasks/documents/documents/` | Folder and tag procedure with an earlier English recording |
| `/blog/03_05_2023_new_features/` | Current feature log and direct link |

The historical English announcement retains its own
`/blog/new-features-released-03/05/2023/` URL. The two feature logs have
explicit URLs because the blog normally derives paths from titles.
`data/permissionBookmarks.yaml` maps old headings to current groups or
individual roles. Keep the existing `#group-…` and `#role-…` targets.
Section and article bookmarks are attached to the corresponding headings
in the directory layout and Markdown. The compatibility sitemap
`static/sitemap-index.xml` points at Hugo’s two language sitemaps.

## Review a change

- Run `./node_modules/.bin/stylelint assets/css/docs.css` and
  `./node_modules/.bin/markdownlint-cli2` with the edited Markdown paths.
- Check both editions at 390, 768 and 1440 pixels in light and dark themes.
  Try the keyboard, language menu, drawer, screenshot zoom, video playback,
  captions and the transcript. Check the release log with its embed unavailable.
- Check Help targets against the app's `MainHeaderQuestions/links.ts`. Check
  internal links, fragments, canonical URLs, language alternates, social
  images and both sitemaps in a fresh build. The current content exclusions
  are in `config/_default/config.toml`.

The domain file `static/CNAME` preserves `docs.qmplus.app` in local output.
Publishing uses the separate `qmplus-docs-publish` repository and is handled
by a human. Generated HTML, dependencies and local build caches stay outside
the source changes.

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Hugo-based documentation website** for QM+ (qmplus-docs), published to [docs.qmplus.app](https://docs.qmplus.app). The site is built on the [Doks theme](https://getdoks.org/), a modern documentation theme, and is deployed via Netlify and GitHub Pages.

### Key Technologies
- **Hugo** (0.107.0, extended version) - Static site generator
- **Doks theme** - Documentation theme with Bootstrap 5
- **npm** - Package and dependency management
- **Netlify** - Primary hosting/deployment platform
- **FlexSearch** - Full-text search
- **KaTeX** - Math typesetting
- **Mermaid** - Diagrams and visualization
- **Highlight.js** - Syntax highlighting

## Development Commands

### Core Commands

- **`npm run start`** - Start local development server (Hugo server on port 1313)
- **`npm run build`** - Build production site to `public/` directory
- **`npm run build-github-pages`** - Build for GitHub Pages deployment (outputs to `docs/` directory with docs.qmplus.app base URL)
- **`npm run build-github-pages2`** - Alternative GitHub Pages build with different base URL (for github.io)

### Code Quality & Linting

- **`npm run lint`** - Run all linting checks (scripts, styles, markdown)
- **`npm run lint:scripts`** - Lint JavaScript (ESLint on `assets/js`, `config`, `functions`)
  - Rules: Uses ESLint recommended config with trailing commas enforced in multiline structures
- **`npm run lint:styles`** - Lint SCSS/CSS files (Stylelint)
- **`npm run lint:markdown`** - Lint markdown files
- **`npm run lint:markdown-fix`** - Auto-fix markdown linting issues

### Testing & Verification

- **`npm run test`** - Run lint checks (currently aliases to `npm run lint`)
- **`npm run check`** - Verify Hugo version
- **`npm run build:preview`** - Build preview version with draft and future posts

### Utilities

- **`npm run clean`** - Remove `public/` and `resources/` directories
- **`npm run clean:install`** - Remove `package-lock.json` and `node_modules/` for fresh install
- **`npm run create`** - Create new content (Hugo new command)
- **`npm run copy:katex-fonts`** - Copy KaTeX fonts from node_modules to static
- **`npm run env`** - Display environment variables

## Project Structure

### Content Organization

```
content/
├── en/              # English content (weight: 10, primary language)
│   ├── docs/        # Documentation pages
│   ├── blog/        # Blog posts
│   └── _index.md    # Home page
└── no/              # Norwegian content (weight: 20, secondary language)
    ├── docs/        # Documentation pages (Norwegian)
    └── _index.md    # Home page (Norwegian)
```

**Multilingual Configuration** (see `config/_default/languages.toml`):
- Default language: English (`en`)
- Additional language: Norwegian (`no`)
- Each language has its own content directory and language-specific settings
- Language selection is done via URL structure

### Key Directories

- **`assets/`** - Source files for processing
  - `js/` - JavaScript modules (Bootstrap, search, KaTeX, Mermaid, etc.)
  - `scss/` - Sass/CSS source files
  - `fonts/` - Custom fonts
  - `images/` - Image assets
- **`layouts/`** - Hugo template files
  - `_default/` - Default layouts (baseof.html, single.html, list.html)
  - `partials/` - Reusable template components
  - `shortcodes/` - Custom content shortcodes
  - `docs/` - Documentation-specific layouts
  - `blog/` - Blog-specific layouts
- **`config/`** - Hugo configuration
  - `_default/` - Default configuration (config.toml, languages.toml, params.toml)
  - `production/` - Production-specific overrides
  - `next/` - Next version configuration
- **`static/`** - Static files (favicons, robots.txt, fonts, etc.)
- **`data/`** - Data files (docs-versions.yml)
- **`functions/`** - Netlify Functions (serverless backend)
- **`i18n/`** - Internationalization translation files (en.yaml, no.yaml)

### Custom Hugo Features

**Available Shortcodes** (in `layouts/shortcodes/`):
- `alert` - Alert/notification boxes
- `details` - Collapsible details sections
- `email` - Email link (privacy-aware rendering)
- `mermaid` - Embed Mermaid diagrams
- `video` - Embed videos
- `zoomableImage` - Images with zoom capability

**Custom Output Formats**:
- `REDIRECTS` - Netlify `_redirects` file
- `HEADERS` - Netlify `_headers` file
- `SITEMAP` - XML sitemap for search engines

### Build Output

- **`public/`** - Primary build output (used by Netlify)
- **`docs/`** - Alternative output for GitHub Pages (used when running `build-github-pages`)
- **`resources/`** - Hugo cache/resources directory (created during build)

## Hugo Configuration Highlights

- **Base URL**: Currently `https://doks.netlify.app/` (configurable per deployment context)
- **Module Mounts**: Hugo modules mount npm packages and source directories:
  - FlexSearch from `node_modules`
  - KaTeX from `node_modules`
  - Mermaid from `node_modules`
  - @hyas/images layouts for responsive image handling
- **Minification**: Enabled for production (JS, CSS, HTML)
- **Taxonomies**: Categories, Tags, Contributors
- **Pagination**: 7 posts per page

## Netlify Deployment

**Build Configuration** (`netlify.toml`):
- **Publish directory**: `public/`
- **Functions directory**: `functions/`
- **Node version**: 16.16.0
- **npm version**: 8.11.0
- **Production command**: `npm run build`
- **Preview/branch deployments**: `npm run build -- -b $DEPLOY_PRIME_URL`
- **Sitemap submission**: Netlify plugin automatically submits sitemaps to Google and Yandex

**Deployment Contexts**:
- **Production** - Runs full build
- **Deploy Preview** - Builds with deploy URL as base
- **Branch Deployment** - Builds with deploy URL as base
- **Next** - Separate environment for next version testing

## Internationalization (i18n)

Translations are defined in YAML files in `i18n/`:
- `en.yaml` - English UI strings
- `no.yaml` - Norwegian UI strings

Update UI labels and strings in these files rather than hardcoding in templates.

## Important Notes for Development

1. **Hugo Extended Required** - This project uses SCSS, which requires Hugo extended version (already installed via `hugo-installer` in postinstall)

2. **npm postinstall** - Hugo binary is automatically downloaded/installed when running `npm install`

3. **Source vs Output** - The `docs/` directory contains built HTML output, not source. Don't edit files in `docs/` directly - they will be regenerated on build.

4. **Content Frontmatter** - Use Hugo markdown frontmatter (YAML/TOML) for page metadata (title, description, weight for ordering, etc.)

5. **Multilingual Content** - When adding new pages, create them in both `content/en/` and `content/no/` directories to maintain parity

6. **Images** - Place in `assets/images/` for Hugo processing or `static/images/` for static serving. The `zoomableImage` shortcode provides zoom functionality.

7. **Search Index** - FlexSearch automatically indexes content. Search data is built during the Hugo build process.

8. **Development Server** - Uses `--disableFastRender` flag to ensure all changes are reflected (slightly slower but more accurate during development)

## Linting & Code Style

- **JavaScript**: ESLint with recommended rules, trailing commas in multiline structures required
- **Styles**: Stylelint with standard SCSS config
- **Markdown**: markdownlint-cli2 checks markdown formatting

Run `npm run lint` before committing code. Use `npm run lint:markdown-fix` to auto-fix markdown issues.

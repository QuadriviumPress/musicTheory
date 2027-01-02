# Open Music Theory

This repository contains the MyST Markdown edition of **Open Music Theory**, an
open, interactive textbook for college-level music theory and aural skills.
The original Jekyll pages have been migrated into a structured MyST book while
preserving their figures, handouts, source files, audio, and embedded media.

The [archived graphics directory](https://github.com/QuadriviumPress/musicTheory/tree/fe257dd8665cbeca7d8a6a8b09547659826ab45b/assets/graphics) preserves 32 PNG files and 28 PDFs outside the current lesson sequence. The [editable handout](assets/graphics/Handouts/HarmoniesByBassScaleDegree.md) remains in this repository. The original attribution and licensing in [SOURCES.md](SOURCES.md) apply.

## Develop locally

Use Node 26 and npm 11.20.0, then install the pinned dependencies:

```bash
npm ci
npm run start
```

The preview server watches the Markdown and configuration for changes.

## Validate and build

```bash
npm run verify
npm run check
npm run build
```

The production site is written to `_build/html`. For a GitHub Pages project
site, set its base path while building:

```bash
BASE_URL=/musicTheory npm run build
```

## Project structure

| Path | Purpose |
| --- | --- |
| `myst.yml` | Book metadata, table of contents, and theme configuration |
| `index.md` | Landing page |
| `chapters/` | Migrated and maintained textbook chapters |
| `assets/graphics/` | Figures, handouts, and notation source files |
| `assets/audio/` | Audio examples |
| `images/` | Site branding and landing-page imagery |
| `SOURCES.md` | Source and license attribution |
| `scripts/` | Validation and build support |

Textbook content is available under CC BY-SA 4.0. Template and build-system
code is available under the MIT License; see `LICENSE` and
`LICENSE-CONTENT.md`.

## Individual lesson PDFs

With the full PDF in `exports/` (from `npm run build:pdf` or the Exports
artifact), run the following in a Python virtual environment before building
the site.

```sh
python3 -m pip install PyMuPDF==1.26.7 PyYAML==6.0.3
npm run build:chapters
npm run build
```

Each lesson keeps the book's printed page numbers and includes its attribution
page. Pages deployment runs the extraction automatically when a compatible
book PDF is available.

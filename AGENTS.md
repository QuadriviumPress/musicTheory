# AGENTS.md

## Standard

<!-- Bindery standard -->
This book follows the [QuadriviumPress MyST baseline](https://github.com/QuadriviumPress/bindery/blob/main/doc/myst-baseline.md) and the [presentation skill](https://github.com/QuadriviumPress/bindery/blob/main/skills/quadrivium-myst-presentation/SKILL.md).

Run `npm ci` before using the shared tools. Both `build` and `check` run
`myst-tools check-site`. Keep the page slugs in `scripts/site-check.json`
aligned with the TOC when renaming pages. For reviewed JPEG photographs,
`npx myst-tools photos images/photo.jpg` writes a sibling AVIF. Preserve
the original and its attribution.
<!-- End Bindery standard -->

## Commands

```bash
npm run start
npm run build
npm run verify
npm run check
npm run build:pdf
npm run build:docx
```

`npm run check` is the production-equivalent verification and HTML build.

## Intentional differences

- Print exports: `build:exports`, `build:pdf`, `build:docx`.

- `verify` runs `myst-tools structure` for labels, references, links, images, footnotes and fences. `check:project` (`scripts/verify-book.mjs`) holds the checks that only this book needs: the page count and leftovers from the Jekyll edition.
- `myst.yml` warns, rather than fails, on `spotify:track:*` link checks. Those URIs are player links, not pages the checker can fetch. Other links still follow the baseline.
- `myst-tools pwa` uses theme color `#7a3553` so the installed app matches this book's branding.
- `package.json` `license` is `MIT` for the tooling. The textbook content license is `CC-BY-SA-4.0` in `myst.yml`.

## Presentation gap

Figures, captions, and quotations are raw HTML, and chapters have no `{exercise}` or `{solution}` directives. That older web-textbook markup is left in place until a later presentation pass.

# Tasks

## 1. Bootstrap Icons migration

- [x] 1.1 Add `bootstrap-icons` through npm and load its CSS font from the local Vite bundle; verify the dependency and icon font asset appear in the production build.
- [x] 1.2 Replace the text-glyph SVG renderer with a semantic Bootstrap Icons adapter, migrate every used icon and the history overflow glyph, preserve size/color/`aria-hidden`, and remove unused legacy exports; verify no custom text-glyph SVG or Unicode icon remains in the app.

## 2. Integration verification

- [x] 2.1 Run `npm run build` and `npm run verify:pages`, then inspect all main workflow pages and history for missing icons, alignment problems, and readable icon sizes.

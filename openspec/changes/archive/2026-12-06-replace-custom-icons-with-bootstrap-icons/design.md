# Design

## Context

See `proposal.md` for motivation. The app uses a local `src/icons.jsx` module whose exported React components currently render text glyphs inside SVG `<text>` elements. `src/main.jsx` consumes those semantic exports across the header, progress navigation, forms, history, contact, quotes, and comparison pages. Bootstrap 5.3 is already imported from npm; the app has no icon package today.

## Goals / Non-Goals

**Goals:**

- Use Bootstrap Icons for every decorative interface icon, including the history overflow ellipsis.
- Preserve the existing named React icon exports, size prop, inherited color, and `aria-hidden` behavior so page-level interactions stay unchanged.
- Load icon font assets locally through Vite so the deployed subpath build can resolve them.

**Non-Goals:**

- Change workflow navigation, copy behavior, form validation, data, or saved-request formats.
- Replace textual route markers (`A` / `B`) or company initials; those are content labels, not icons.
- Add Bootstrap JavaScript or another React icon wrapper dependency.

## Decisions

1. **Use the official `bootstrap-icons` npm package and its CSS font classes.** Import `bootstrap-icons/font/bootstrap-icons.css` through the existing Vite module graph. This keeps the font files bundled locally and uses the existing npm workflow. A separate React icon component package would add another runtime abstraction; remote CDN assets could fail or resolve incorrectly under the project's GitHub Pages subpath.

2. **Keep `src/icons.jsx` as a semantic adapter.** Replace its glyph map and SVG `<text>` renderer with an icon-name-to-Bootstrap-class map that returns an `<i>` element. Preserve the current exports and `size` prop so screens do not need to change their icon contracts. Give the element a shared class for inline alignment and apply the requested pixel size as font size; Bootstrap text color utilities and surrounding CSS continue to control color.

3. **Map each used icon by meaning, not by visual guess alone.** Use Bootstrap equivalents for arrows, box, calendar, check/check-circle, chevron, clipboard, clock, pencil, file, house, info, chart, location, chat, telephone, plus, shield-check, stars, star-fill, trash, truck, upload, and close. Replace the `⋯` history action glyph with Bootstrap's three-dots icon. Keep all these icons decorative (`aria-hidden="true"`); existing button labels remain the accessible names.

4. **Remove unused icon exports with the old renderer.** The app should not retain a second glyph-based icon path after migration. Search `src/main.jsx` and `src/icons.jsx` for remaining text glyphs or custom icon SVGs as part of verification.

## Risks / Trade-offs

- [Some icon silhouettes or baseline metrics differ from the current placeholders] → Preserve each call site's requested size and adjust only shared alignment or specific size mappings after reviewing the pages.
- [A misspelled Bootstrap class can silently render no icon] → Verify the full class mapping against the installed package and run the existing production build and GitHub Pages asset check.
- [Bundled icon font increases the asset payload] → Import only the package CSS/font asset required by the icon font; do not add another icon implementation.

## Migration Plan

1. Add `bootstrap-icons` with npm and import its CSS through the local app bundle.
2. Convert the semantic exports and history ellipsis to Bootstrap Icons classes, preserving size and accessibility behavior.
3. Run `npm run build` and `npm run verify:pages`; inspect the rendered pages for missing icons and alignment changes.

Rollback by reverting the dependency and icon adapter changes together.

## Open Questions

None.

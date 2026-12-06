# Proposal

## Why

The app currently draws icons by placing Unicode characters inside custom SVG wrappers, so their shape and visual weight vary from a consistent icon set. Replacing them with Bootstrap Icons will align the iconography with the existing Bootstrap 5.3 interface and make icon sizing, color, and accessibility behavior easier to maintain.

## What Changes

- Add the `bootstrap-icons` package through the existing npm workflow.
- Replace every in-app icon glyph and custom text-SVG icon with a matching Bootstrap Icon, including navigation, form, status, contact, quote, comparison, and overflow-menu icons.
- Keep existing icon meanings, approximate sizes, inherited colors, and decorative accessibility treatment.
- Replace the custom glyph-to-SVG renderer with a thin adapter that maps existing semantic icon names to Bootstrap Icons classes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is an icon-library implementation migration with no change to workflow behavior or data.

## Impact

- `package.json` and `package-lock.json`: add Bootstrap Icons.
- `src/icons.jsx` and `src/main.jsx`: map current icon usages to Bootstrap Icons and remove the text-glyph SVG layer.
- `src/styles.css`: remove any icon-specific overrides that are no longer needed, while retaining layout and color rules.

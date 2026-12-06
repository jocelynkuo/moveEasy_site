# Proposal

## Why

The `move-step-navigation-to-sidebar` change is ready for implementation, but its desktop and narrow-screen layout choices are easier to review visually before code changes begin. A Figma preview of the first “搬家需求” page will let the user confirm the sidebar hierarchy and content density in the target design file.

## What Changes

- Create a Figma visual preview of the MoveEasy first workflow page based on the approved sidebar navigation proposal.
- Show the five workflow stages in a left sidebar on desktop, with “搬家需求” active and future stages visibly unavailable.
- Keep the form content in the main column, including moving date, origin and destination, move size, box count, major items, floor and elevator details, special needs, notes, and the “查看推薦業者” action.
- Include a narrow-screen variant that presents progress compactly above the form.
- The current MoveEasy UI destination is the [MoveEasy Figma page](https://www.figma.com/design/UwiPCzgpQw5aXYQX9VypNf/MoveEasy?node-id=0-1), with the [desktop homepage frame](https://www.figma.com/design/UwiPCzgpQw5aXYQX9VypNf/MoveEasy?node-id=1-146) and [mobile homepage frame](https://www.figma.com/design/UwiPCzgpQw5aXYQX9VypNf/MoveEasy?node-id=1-204).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This change creates a reviewable design artifact and does not alter user-facing product behavior.

## Impact

- Figma file `Banners`, starting from node `2105:283`.
- Existing MoveEasy visual language and the “搬家需求” form content in `src/main.jsx` provide the design reference.
- No source code, API, or dependency changes.

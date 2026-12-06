# Proposal

## Why

The five-step progress bar currently occupies a full horizontal row above every workflow page, adding to the header and page-level controls and pushing useful content below the fold. On the recommendations page, the progress step for “搬家需求” and the page’s “回到上一頁” control both lead to the request form, making separate navigation roles look repetitive.

Moving workflow progress into a left sidebar on wider screens will reduce vertical stacking and visually separate stage navigation from page-level back controls. This keeps progress context available while making the content area more direct.

## What Changes

- Move the five-step workflow progress navigation from the top of the page into a left-side sidebar on wider screens.
- Connect all five desktop sidebar step markers with one continuous vertical line behind the markers, as shown in the revised Figma preview.
- Keep the current stage highlighted and preserve the existing rule that only completed earlier stages are directly selectable.
- Keep page-level back controls in the content area, visually separate from workflow progress navigation.
- Rename the recommendations page's generic “回到上一頁” control to “修改搬家需求” so its destination and purpose are explicit alongside the progress step.
- Adapt the progress navigation for narrow screens so it remains legible and usable without taking a large amount of vertical space.
- Preserve the existing header, history access, workflow content, and active-request state behavior.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `workflow-navigation`: Change the layout and responsive presentation of the five-step progress navigation while preserving its role, stage indication, and separation from local back controls.

## Impact

- `src/main.jsx`: workflow shell and progress navigation placement.
- `src/styles.css`: desktop sidebar layout and responsive progress navigation styles.
- `openspec/changes/move-step-navigation-to-sidebar/specs/workflow-navigation/spec.md`: progress navigation requirements and scenarios.
- No API or dependency changes are expected.

## Design Reference

The revised homepage preview is on the `Page 1` page in [MoveEasy Figma](https://www.figma.com/design/UwiPCzgpQw5aXYQX9VypNf/MoveEasy?node-id=0-1). The desktop frame is [MoveEasy / 搬家需求首頁 / Desktop Sidebar](https://www.figma.com/design/UwiPCzgpQw5aXYQX9VypNf/MoveEasy?node-id=1-146); the mobile frame is [MoveEasy / 搬家需求首頁 / Mobile Progress](https://www.figma.com/design/UwiPCzgpQw5aXYQX9VypNf/MoveEasy?node-id=1-204).

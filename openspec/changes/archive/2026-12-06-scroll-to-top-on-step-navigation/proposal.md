# Proposal

## Why

When users move to another stage in the inquiry workflow, the browser can preserve the previous page's scroll offset. The newly displayed page may then open partway down, hiding its heading and making navigation feel inconsistent.

## What Changes

- Return the viewport to the top whenever the active workflow stage changes.
- Apply the behavior to workflow navigation actions, including resuming a saved request at its recorded stage.
- Keep the behavior scoped to workflow stage changes; opening or closing the inquiry history modal does not count as loading a new page.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `workflow-navigation`: Require the viewport to return to the top when a different workflow stage is displayed.

## Impact

- `src/main.jsx`: workflow stage changes and scroll-position handling.
- `openspec/specs/workflow-navigation/spec.md`: navigation behavior requirements and scenarios.

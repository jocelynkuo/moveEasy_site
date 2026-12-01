# Proposal

## Why

The quote-organization page currently offers two buttons that open the same comparison view. Removing the redundant “查看目前報價” button leaves one clear way to continue while preserving the existing quote editing and deletion controls.

## What Changes

- Remove the “查看目前報價” button from the quote-organization page.
- Keep “前往比較” as the action to open the quote comparison view when confirmed quotes exist.
- Keep quote editing, deletion, and the existing empty and one-quote guidance unchanged.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `page-call-to-action`: Specify that quote comparison is reached through the single “前往比較” action and that the duplicate “查看目前報價” button is not shown.

## Impact

- `src/main.jsx`: quote-organization page actions.
- OpenSpec delta for `page-call-to-action`.

# Proposal

## Why

After saving a quote, users need clear next-step choices without scrolling back through the quote form. Place both options together at the bottom right so users can either collect another company's quote or compare the saved quotes.

## What Changes

- Add a “新增更多報價” button beside “前往比較” on the quote-organization page.
- Place both buttons side by side at the bottom right of the page, after the quote content.
- Make “新增更多報價” return to vendor recommendations so the user can choose another company; preserve the current request and saved quotes.
- Keep “前往比較” as the primary action opening the comparison page; present “新增更多報價” as its secondary action to preserve the existing one-primary-action rule.
- Retain the existing quote edit and delete controls.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `page-call-to-action`: Define the bottom-right placement and parallel next-step actions on the quote-organization page.
- `workflow-navigation`: Define the new action's return to vendor recommendations while preserving the active request and quotes.

## Impact

- `src/main.jsx`: quote-organization actions and layout.
- `openspec/specs/page-call-to-action/spec.md` and `openspec/specs/workflow-navigation/spec.md` via change deltas.

# Design

## Context

See `proposal.md` for the motivation. The application currently renders a shared header, a horizontal `Progress` navigation, the active workflow page in `main`, and a footer. Inquiry history is rendered as a full-screen modal with its own fixed shell behavior and hides workflow progress.

The five progress steps are already state-aware: completed earlier steps can be selected, future steps are disabled, and the current step is highlighted. Page-level back controls are rendered within selected workflow pages.

## Goals / Non-Goals

**Goals:**

- Put the progress navigation beside workflow content on wider screens.
- Preserve its current step selection and disabled-step behavior.
- Keep local back controls in the content column, clearly separate from progress navigation.
- Keep narrow-screen navigation compact and usable.
- Avoid changing history modal layout, page content, or active request state.

**Non-Goals:**

- Changing the number, names, sequence, or completion rules of workflow steps.
- Removing the recommendations page's explicit back control.
- Reworking global header or history navigation.

## Decisions

### Use a responsive workflow shell around progress and main content

Render the progress navigation and workflow `main` as siblings inside a workflow layout container when history is closed. On wider screens, use a two-column layout with a fixed-width left navigation column and a flexible content column. Keep the existing page container sizing within the content column, adjusting its width so it does not add unnecessary horizontal margins. Keep the footer outside this layout.

This keeps the sidebar aligned with page content and preserves the existing shared header and footer. An alternative was to position the sidebar independently against the viewport; that would make alignment and responsive sizing harder to maintain.

The desktop sidebar uses a single continuous vertical connector centered behind the five step markers, spanning from the first marker through the fifth. Keep the marker circles visually on top of the connector so the line reads as a link between the steps without obscuring their states. This follows the revised [desktop Figma frame](https://www.figma.com/design/UwiPCzgpQw5aXYQX9VypNf/MoveEasy?node-id=1-146) on the [MoveEasy Figma page](https://www.figma.com/design/UwiPCzgpQw5aXYQX9VypNf/MoveEasy?node-id=0-1).

### Retain a compact horizontal progress row on narrow screens

At the existing tablet/mobile breakpoint, return the workflow shell to a single column and render the progress steps horizontally with compact labels and connectors. Use the active stage's short label where needed and ensure the row can fit narrow viewports without forcing page-wide horizontal scrolling, following the [mobile Figma frame](https://www.figma.com/design/UwiPCzgpQw5aXYQX9VypNf/MoveEasy?node-id=1-204).

A vertically stacked sidebar on phones would consume too much of the limited viewport width and height. Hiding progress entirely would remove stage context.

### Keep workflow-specific navigation semantics unchanged

Continue using the same five-step data, click handling, and disabled state rules. The sidebar is the progress navigation; page-level back controls remain in their current page components. Preserve the history modal's current branch so the responsive workflow shell is not applied to it.

## Risks / Trade-offs

- [The sidebar can compress content on medium-width screens] → Use a breakpoint aligned with the existing responsive layout and retain the compact horizontal layout below it.
- [Long step labels may wrap or become hard to scan in the sidebar] → Give the navigation column enough width for the current labels and keep labels visible at desktop sizes.
- [The revised shell could alter history modal sizing if applied globally] → Scope the new layout wrapper and styles to the non-history workflow view.

## Migration Plan

No data migration is needed. Replace the top-level progress row with the responsive workflow shell, then remove or adapt the old progress-row styles. Rollback consists of restoring the progress navigation above `main` and its existing horizontal styles.

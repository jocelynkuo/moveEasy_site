# Design

## Context

See `proposal.md` for motivation and scope. The existing first workflow page is a Traditional Chinese moving request form with sections for move date, origin and destination, move size, box count and items, floor and elevator details, special handling, and notes. The related `move-step-navigation-to-sidebar` proposal calls for a five-step left sidebar on wide screens and compact horizontal progress on narrow screens.

The target is the user's existing Figma file `Banners`, starting from node `2105:283`. The frame dimensions and surrounding page organization have not been inspected in this planning-only change.

## Goals / Non-Goals

**Goals:**

- Provide a reviewable desktop design of the first workflow page using a left-side step navigation.
- Provide a narrow-screen counterpart that keeps progress visible without crowding the form.
- Make the active first step, future unavailable steps, form section hierarchy, and primary action clear.
- Reuse the existing MoveEasy color, typography, and card styling as the visual direction.
- Keep the design in the supplied Figma file and preserve the existing content around the target node.

**Non-Goals:**

- Editing application source code or changing application behavior.
- Designing later workflow stages or the inquiry history view.
- Replacing or reorganizing unrelated content in the Figma file.

## Decisions

### Create a desktop frame and a mobile frame for the same first step

Use a desktop frame with a persistent left progress column beside the form content. Use a separate phone-width frame with a compact horizontal progress presentation above the form. This exposes the main responsive trade-off for review in one pass. A desktop-only frame would leave the narrow-screen treatment unresolved.

Use conventional review sizes of 1440 px wide for desktop and 390 px wide for mobile unless the target file provides a clear existing frame convention when the Figma file is opened.

### Keep the existing form hierarchy and labels

Represent the form's current sections and field groups in their existing order, and keep the primary action labeled “查看推薦業者”. This makes the preview a faithful navigation-layout review instead of introducing a new form design. Use realistic sample field values only where needed to communicate selected and filled controls; do not imply that data was submitted.

### Add review frames alongside the referenced node

Use node `2105:283` as the placement/reference point and add clearly named desktop and mobile review frames nearby. Preserve existing nodes and components. Avoid modifying any shared library components as part of the preview.

## Risks / Trade-offs

- [The target node may belong to a page or section with different sizing conventions] → Inspect its context before placing frames and adapt placement while preserving existing content.
- [The full form may be too tall for a single phone frame] → Show the form's natural scroll layout and prioritize the first screen's navigation, first form sections, and primary action placement; do not compress controls unrealistically.
- [The mockup may diverge from the proposal's final breakpoint] → Treat the desktop and phone frames as responsive examples, not as a commitment to an exact CSS breakpoint.

## Migration Plan

No product migration is required. Add the review frames to the supplied Figma file. If the preview is not accepted, remove only the newly added frames; leave the referenced node and existing file contents intact.

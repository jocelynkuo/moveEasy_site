# Design

## Context

See proposal.md for the motivation. The current catalog has three original records and 24 added records in `src/main.jsx`. Recommendations match a company when its service areas include both the selected origin and destination.

## Goals / Non-Goals

**Goals:**
- Make the two requested route groups disjoint and straightforward to verify from each record's service areas.
- Preserve the original three records and the existing special-service behavior.

**Non-Goals:**
- Change recommendation matching, request-form behavior, company profiles, or fees.

## Decisions

- Keep `mock-01` through `mock-12` and remove `mock-13` through `mock-24`. This preserves the first half of the existing synthetic catalog and limits unrelated record churn.
- Assign `mock-01` through `mock-06` to Taipei City → Taoyuan City, and `mock-07` through `mock-12` to Taipei City → New Taipei City. Set each record's service areas to exactly its assigned origin and destination, removing cross-route overlap.
- Retain all three required special services on each kept record. No fee or price field is added; recommendation eligibility continues to use the current service-area and service matching behavior.
- The three original records remain unchanged. With current original coverage, the recommendation lists contain 9 eligible companies for Taipei City → New Taipei City and 7 for Taipei City → Taoyuan City, including the six new records in each route group.

## Risks / Trade-offs

- Removing half the synthetic catalog reduces the number of distinct profiles available for other city pairs → Keep the original records unchanged and limit this proposal to the two routes requested.
- Route assignments are encoded in mock data, so later edits could create overlap → Validate the 12 added records' service areas against the six-per-route requirement when implementing.

## Migration Plan

Replace the 24 added records with the 12 specified records in the existing catalog. Rollback is to restore the removed records and their prior service areas from version control.

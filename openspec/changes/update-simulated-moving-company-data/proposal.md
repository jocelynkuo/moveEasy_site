# Proposal

## Why

The recommendation prototype currently has only three companies, and its service filters can leave common city pairs with too few results. The move-size selector also duplicates information already captured by box count and item details, while preventing the request flow from focusing on the information users need to compare companies.

## What Changes

- Add 24 synthetic moving-company records to the existing three, for 27 simulated companies total. Ensure every new record serves both Taipei City and Taoyuan City so requests on that route have ample recommendations.
- Make every simulated company support large furniture, fragile items, and moves without an elevator, so selecting any combination of these requirements does not exclude otherwise eligible companies.
- Remove the move-size options and their related request state, validation, recommendation summary content, and generated inquiry text. Keep box count, major-item details, and the companies' descriptive suitability labels.
- Do not add a $500 charge for selected special requirements; that fee request was removed in the user's correction.
- Keep all added company identities and contact details clearly synthetic prototype data.

## Capabilities

### New Capabilities

- `moving-company-recommendations`: Define the simulated company catalog, required service support, and recommendation coverage for Taipei City to Taoyuan City requests.

### Modified Capabilities

- `moving-request-form`: Remove move-size selection while preserving other request details and their use in recommendations and generated inquiries.

## Impact

- `src/main.jsx`: company records and service matching, request form state and validation, request summary, recommendation cards, and generated inquiry text.
- `src/styles.css`: remove move-size option styling if no longer used elsewhere.
- `openspec/specs/moving-request-form/spec.md` via a delta in this change, plus a new `moving-company-recommendations` capability spec.
- No API or dependency changes are expected.

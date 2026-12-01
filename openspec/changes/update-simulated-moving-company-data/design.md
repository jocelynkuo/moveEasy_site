# Design

## Context

See `proposal.md` for the motivation and the two spec deltas for observable behavior. The prototype currently keeps three company records in a static array in `src/main.jsx`; recommendations require a company to serve both selected cities and to list every selected special need in its `services`. Request size is stored in form state, validated, and copied into the request text and recommendation summary. Box count and major-item details are separate fields. Inquiry history stores a generic copy of the form object in browser storage.

## Goals / Non-Goals

**Goals:**

- Keep the catalog deterministic and compatible with the existing recommendation card and matching flow.
- Give every company the same three supported special-needs values and provide broad Taipei City to Taoyuan City coverage.
- Remove move size from user request data and presentation while preserving box count, item details, and saved request compatibility.

**Non-Goals:**

- Adding real company records, a remote data source, or new dependencies.
- Introducing pricing or special-needs surcharges; the user removed the $500 request.
- Removing the company profile's descriptive “適合類型” metadata, which is separate from the request form's move-size selection.

## Decisions

### Extend the static company catalog with explicit synthetic records

Add 24 stable records to the existing array rather than generating records at runtime or adding a backend. Explicit records keep recommendations reproducible and allow each company profile to retain its name, description, service areas, ratings, and contact placeholders. Give each new record a unique stable ID; include both `台北市` and `桃園市` in its service areas; and include all three supported special-needs labels in its services. Other service areas and descriptive profile values may vary. Use clearly synthetic or non-dialable contact placeholders so the added records cannot be mistaken for real providers.

This preserves the current city-pair and selected-service matching rule. Because all 24 additions serve both cities and all special needs, the route remains covered for every combination selected by the user.

### Remove move size from request state and request-facing content

Remove the move-size choice from the request form and remove its state, required-field validation, request summary content, and generated inquiry text. Keep the existing box-count and major-item fields and use them to describe the request. Do not use company `types` metadata to filter recommendations; it remains descriptive profile information.

Existing history records may still contain a legacy `form.size` property. Ignore that property when rendering or generating new request content; keep the history envelope version and leave unrelated stored fields intact, so old records remain readable without a migration.

### Keep special needs as service capabilities, without fee logic

Continue using the selected special-needs list for recommendation matching and inquiry text. Normalize all company service lists to include “大型家具”, “易碎物品”, and “無電梯搬運”. Do not compute or display a fee from these selections.

## Risks / Trade-offs

- [Twenty-four eligible companies can make the result page long] → Keep the existing responsive company grid and allow the page to scroll; do not hide eligible companies or change the requested catalog size.
- [Synthetic contact details could resemble real providers] → Use visibly fake or non-dialable placeholders and retain the prototype-data label.
- [Older browser records contain the removed size field] → Treat it as an ignored legacy property and avoid changing the history storage version.

## Migration Plan

No server or database migration is needed. Update the static catalog and request-facing form content together. Existing history records remain readable because the form is stored as an open object and the removed property is no longer required or displayed. Rollback consists of restoring the prior catalog and request form controls.

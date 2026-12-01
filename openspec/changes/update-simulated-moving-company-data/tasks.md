# Tasks

## 1. Remove Move-Size Request Input

- [x] 1.1 Remove the move-size choices, form state, and required-field validation; preserve box count, item details, and other request validation, and verify a valid request advances without a size selection.
- [x] 1.2 Remove move size from recommendation summaries and generated inquiry messages, update recommendation copy that claims size-based filtering, and verify the recommendation summary retains box count while the message retains box count and major items; verify legacy saved requests still resume when they contain a `size` value.
- [x] 1.3 Remove move-size-only styling if it becomes unused and verify the responsive request form has no empty selection section or broken spacing.

## 2. Expand Simulated Company Catalog

- [x] 2.1 Add 24 stable synthetic company records to the original 3, with unique IDs and prototype-safe contact placeholders; verify the catalog contains 27 records and all 24 additions serve both Taipei City and Taoyuan City.
- [x] 2.2 Ensure every existing and added company lists large furniture, fragile items, and moves without an elevator as supported services; verify a Taipei City to Taoyuan City request returns at least 24 eligible companies with no special needs and with all three selected.
- [x] 2.3 Preserve the simulated-data labels and existing recommendation card structure; verify the 27 profiles render within the responsive results grid without missing fields.

## 3. Integration

- [x] 3.1 Run the production build and inspect the request-to-recommendations flow for Taipei City to Taoyuan City, confirming the move-size field is absent and all eligible mock providers are available.

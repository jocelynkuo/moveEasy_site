# Proposal

## Why

The preceding prototype change added 24 simulated companies, but the catalog is larger than needed and does not clearly balance the two target routes. Reducing the additions to 12 and assigning six to each route keeps enough variety while making the Taipei-to-New-Taipei and Taipei-to-Taoyuan coverage intentional and easy to verify.

## What Changes

- Reduce the added simulated company records from 24 to 12, keeping the original 3 records.
- Assign exactly 6 added companies to Taipei City → New Taipei City and 6 to Taipei City → Taoyuan City. Each added record serves only its assigned route, so the two added groups do not overlap.
- Keep all 12 added companies identified as simulated prototype data and accepting large furniture, fragile items, and moves without an elevator.
- Do not introduce special-item fees.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `moving-company-recommendations`: Revise the simulated catalog size and route coverage requirement introduced by the completed `update-simulated-moving-company-data` change.

## Impact

- `src/main.jsx`: simulated company records and their service areas; recommendation results for the two target city pairs.
- OpenSpec delta for `moving-company-recommendations`.

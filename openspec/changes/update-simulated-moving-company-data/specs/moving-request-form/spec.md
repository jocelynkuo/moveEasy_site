# Spec Delta

## ADDED Requirements

### Requirement: Request flow does not require a move-size choice
The system SHALL collect box count and major-item details without requiring users to choose a move-size category. Recommendation summaries SHALL omit a move-size category while retaining the existing box-count summary, and generated inquiry messages SHALL retain box-count and major-item details while omitting a move-size category.

#### Scenario: User submits a request without choosing a move size
- **WHEN** the user completes all required request details except for a move-size category
- **THEN** the request can advance to recommendations without move-size validation feedback

#### Scenario: User reviews request details
- **WHEN** the request is shown in a recommendation summary or generated inquiry message
- **THEN** the recommendation summary omits move size and retains its existing box-count detail, while the generated inquiry retains box count and major-item details and omits move size

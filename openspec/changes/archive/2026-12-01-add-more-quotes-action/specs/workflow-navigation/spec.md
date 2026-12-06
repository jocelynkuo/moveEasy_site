# Spec Delta

## MODIFIED Requirements

### Requirement: Quote organization returns to recommendations
The system SHALL display a top-left “返回推薦業者” control on the quote-organization page and a “新增更多報價” action that returns the user to vendor recommendations.

#### Scenario: Return from quote organization
- **WHEN** the user activates “返回推薦業者” on the quote-organization page
- **THEN** the system displays vendor recommendations for the active request

#### Scenario: Add another company's quote
- **WHEN** the user activates “新增更多報價” on the quote-organization page
- **THEN** the system displays vendor recommendations so the user can choose another company

### Requirement: Back-navigation preserves active request state
The system SHALL preserve the active request's form values, selected vendor, edited inquiry message, unsubmitted quote input, parsed quote result, and confirmed quotes when returning to recommendations.

#### Scenario: Return after editing inquiry message
- **WHEN** the user edits the inquiry message and returns to recommendations
- **THEN** reopening the same vendor inquiry restores the edited message

#### Scenario: Return after organizing quotes
- **WHEN** the user returns to recommendations from quote organization or comparison
- **THEN** the active request retains all quote input and confirmed quote data

#### Scenario: Add another quote after saving one
- **WHEN** the user activates “新增更多報價” after confirming a quote
- **THEN** recommendations open while the active request and all confirmed quotes remain available

# Spec Delta

## ADDED Requirements

### Requirement: Workflow stage navigation returns the viewport to the top
When navigation displays a different workflow stage, the system SHALL reset the viewport to the top of the page.

#### Scenario: Navigate to another workflow stage
- **WHEN** the user navigates to a different workflow stage
- **THEN** the newly displayed page starts at the top of the viewport

#### Scenario: Resume a request at its saved workflow stage
- **WHEN** the user resumes a saved request and its workflow stage is displayed
- **THEN** the page starts at the top of the viewport

# Spec Delta

## MODIFIED Requirements

### Requirement: Progress and navigation have distinct roles
The system SHALL present the five-step progress indicator separately from clearly labeled page-level navigation controls, use it to show workflow stage context, and use the history control to switch records.

#### Scenario: User views a workflow stage
- **WHEN** any of the five workflow stages is displayed
- **THEN** the progress indicator identifies the active stage without replacing the page's explicit navigation control

#### Scenario: User views a workflow stage on a wide screen
- **WHEN** any of the five workflow stages is displayed on a wide screen
- **THEN** the progress indicator appears in a left-side sidebar, identifies the active stage, connects all five step markers with one continuous vertical line, and remains visually separate from the page's explicit back control in the content area

#### Scenario: User views a workflow stage on a narrow screen
- **WHEN** any of the five workflow stages is displayed on a narrow screen
- **THEN** the progress indicator remains visible in a compact, legible layout that does not dominate the page vertically, identifies the active stage, and remains distinct from page-level back controls

#### Scenario: User returns from recommendations to edit the request
- **WHEN** the user activates either the completed “搬家需求” progress step or the recommendations page's “修改搬家需求” control
- **THEN** the request form is displayed and the two controls remain visually identifiable as workflow progress navigation and a page-level edit action

#### Scenario: User views history
- **WHEN** the history view is displayed
- **THEN** the system does not present history as an additional numbered workflow step

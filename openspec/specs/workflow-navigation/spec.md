# workflow-navigation Specification

## Purpose

Provide predictable, state-preserving navigation across MoveEasy's inquiry workflow and between saved moving requests, while retaining clear progress feedback.

## Requirements

### Requirement: Inquiry page provides a previous-page control
The system SHALL display a top-left arrow control on the inquiry page that returns the active request to vendor recommendations.

#### Scenario: Return from inquiry to recommendations
- **WHEN** the user activates the top-left previous-page control on the inquiry page
- **THEN** the system displays vendor recommendations for the active request

### Requirement: Quote organization returns to recommendations
The system SHALL display a top-left “返回推薦業者” control on the quote-organization page and a “新增更多報價” action that returns the user to vendor recommendations.

#### Scenario: Return from quote organization
- **WHEN** the user activates “返回推薦業者” on the quote-organization page
- **THEN** the system displays vendor recommendations for the active request

#### Scenario: Add another company's quote
- **WHEN** the user activates “新增更多報價” on the quote-organization page
- **THEN** the system displays vendor recommendations so the user can choose another company

### Requirement: Comparison returns to recommendations
The system SHALL display a top-left “返回推薦業者” control on the comparison page.

#### Scenario: Return from comparison
- **WHEN** the user activates “返回推薦業者” on the comparison page
- **THEN** the system displays vendor recommendations for the active request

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

### Requirement: History is globally accessible
The system SHALL provide an “詢價紀錄” control in the application header that opens the history view from any workflow stage.

#### Scenario: Open history during active workflow
- **WHEN** the user activates “詢價紀錄” while working on a request
- **THEN** the system saves the active request state and displays the history view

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

### Requirement: Inquiry history opens as a full-screen modal
The system SHALL display inquiry history in a modal that covers the full viewport, hides the underlying workflow and footer, and reuses the shared header's existing inquiry-history control as the modal's close control.

#### Scenario: Open inquiry history
- **WHEN** the user activates “詢價紀錄” in the shared header from any workflow stage
- **THEN** the history modal fills the viewport, the underlying workflow and footer are hidden, the shared header remains visible, and the same top-right control changes to an “X” with the accessible name “關閉詢價紀錄”; no second close control is shown

### Requirement: Closing inquiry history restores the previous workflow view
The system SHALL close inquiry history when the user activates the same top-right control in its “X” state, restore the workflow stage and in-progress state that were visible before history opened, and return the control to its “詢價紀錄” state.

#### Scenario: Close inquiry history
- **WHEN** the user activates the top-right “X” control while viewing inquiry history
- **THEN** the modal closes, the previously visible workflow stage and its in-progress state are restored, and the same control again displays “詢價紀錄”

### Requirement: Header brand logo returns to the workflow home
The system SHALL make the left-side MoveEasy brand logo a navigation control that returns the user to the first moving-request page while preserving the active request data.

#### Scenario: Return home from a later workflow stage
- **WHEN** the user activates the MoveEasy logo from a workflow stage or inquiry history
- **THEN** the first moving-request page is displayed and the active request data remains available

### Requirement: Workflow stage navigation returns the viewport to the top
When navigation displays a different workflow stage, the system SHALL reset the viewport to the top of the page.

#### Scenario: Navigate to another workflow stage
- **WHEN** the user navigates to a different workflow stage
- **THEN** the newly displayed page starts at the top of the viewport

#### Scenario: Resume a request at its saved workflow stage
- **WHEN** the user resumes a saved request and its workflow stage is displayed
- **THEN** the page starts at the top of the viewport

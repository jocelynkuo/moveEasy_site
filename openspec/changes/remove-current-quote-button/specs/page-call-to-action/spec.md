# Spec Delta

## MODIFIED Requirements

### Requirement: Supporting controls are not primary calls to action
The system SHALL keep form choices, local navigation, editing, deletion, modal controls, and other supporting actions distinct from the page's single primary call to action. When confirmed quotes exist on the quote-organization page, the system SHALL provide only one action that opens quote comparison.

#### Scenario: User uses a supporting control
- **WHEN** the user activates a form choice, back control, edit or delete control, or history modal control
- **THEN** that control remains available without being presented as an additional primary call to action

#### Scenario: User opens quote comparison from organized quotes
- **WHEN** one or more confirmed quotes are shown on the quote-organization page
- **THEN** the page displays “前往比較” as the single action that opens quote comparison and does not display “查看目前報價”

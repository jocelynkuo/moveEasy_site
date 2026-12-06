# Spec Delta

## MODIFIED Requirements

### Requirement: Each page presents one primary call to action
The system SHALL present exactly one primary call-to-action button on each visible page, including the inquiry history view. On the quote-organization page with confirmed quotes, it SHALL place the primary “前往比較” and secondary “新增更多報價” buttons side by side at the bottom right, after the quote content.

#### Scenario: Page contains multiple possible next actions
- **WHEN** a workflow or history page is displayed
- **THEN** exactly one button is presented as that page's primary call to action

#### Scenario: Page has conditional content
- **WHEN** the visible page changes based on empty, saved, or completed data
- **THEN** the displayed state still contains no more than one primary call-to-action button

#### Scenario: User completes quote organization
- **WHEN** one or more confirmed quotes are displayed on the quote-organization page
- **THEN** the “前往比較” primary button and “新增更多報價” secondary button appear side by side at the bottom right after the quote content

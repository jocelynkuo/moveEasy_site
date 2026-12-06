# page-call-to-action Specification

## Purpose

確保 MoveEasy 每個可見頁面都清楚呈現唯一的主要行動按鈕，讓使用者能辨認當前最重要的下一步，同時保留完成流程所需的輔助控制。

## Requirements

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

### Requirement: Supporting controls are not primary calls to action
The system SHALL keep form choices, local navigation, editing, deletion, modal controls, and other supporting actions distinct from the page's single primary call to action. When confirmed quotes exist on the quote-organization page, the system SHALL provide only one action that opens quote comparison.

#### Scenario: User uses a supporting control
- **WHEN** the user activates a form choice, back control, edit or delete control, or history modal control
- **THEN** that control remains available without being presented as an additional primary call to action

#### Scenario: User opens quote comparison from organized quotes
- **WHEN** one or more confirmed quotes are shown on the quote-organization page
- **THEN** the page displays “前往比較” as the single action that opens quote comparison and does not display “查看目前報價”

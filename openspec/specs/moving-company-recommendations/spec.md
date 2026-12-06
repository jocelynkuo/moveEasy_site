# moving-company-recommendations Specification

## Purpose

Provides a useful set of clearly simulated moving-company recommendations based on the requested origin, destination, and special handling needs, including reliable coverage for moves between Taipei City and Taoyuan City.

## Requirements

### Requirement: Simulated companies support the listed special handling needs
The system SHALL represent every simulated moving company as accepting large furniture, fragile items, and moves without an elevator. Selecting any combination of these needs SHALL NOT exclude a company that serves both cities in the request.

#### Scenario: User selects special handling needs
- **WHEN** the user requests any combination of large furniture, fragile items, and moves without an elevator
- **THEN** every company that serves both the origin and destination remains eligible for recommendations

### Requirement: Company catalog covers Taipei City to Taoyuan City moves
The system SHALL provide 15 clearly simulated company records in total, including the original 3 and 12 additional records. Exactly 6 additional records SHALL serve Taipei City to New Taipei City, and exactly 6 additional records SHALL serve Taipei City to Taoyuan City; each additional record SHALL serve only its assigned route.

#### Scenario: User requests a move from Taipei City to New Taipei City
- **WHEN** the user submits a valid request whose origin is Taipei City and destination is New Taipei City
- **THEN** all 6 additional companies assigned to that route are eligible for recommendations, independent of which listed special handling needs are selected

#### Scenario: User requests a move from Taipei City to Taoyuan City
- **WHEN** the user submits a valid request whose origin is Taipei City and destination is Taoyuan City
- **THEN** all 6 additional companies assigned to that route are eligible for recommendations, independent of which listed special handling needs are selected

#### Scenario: User views a simulated recommendation
- **WHEN** a company from the simulated catalog appears in recommendations
- **THEN** its displayed profile is identified as simulated prototype data

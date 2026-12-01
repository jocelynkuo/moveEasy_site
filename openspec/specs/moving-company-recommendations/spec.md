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
The system SHALL provide 27 clearly simulated company records in total, including the original 3 and 24 additional records, and at least 24 records SHALL serve both Taipei City and Taoyuan City.

#### Scenario: User requests a move from Taipei City to Taoyuan City
- **WHEN** the user submits a valid request whose origin is Taipei City and destination is Taoyuan City
- **THEN** at least 24 simulated companies are eligible for recommendations, independent of which listed special handling needs are selected

#### Scenario: User views a simulated recommendation
- **WHEN** a company from the simulated catalog appears in recommendations
- **THEN** its displayed profile is identified as simulated prototype data

# cart Specification

## Purpose
Totals for the shopping cart.

## Requirements

### Requirement: Cart total
The system SHALL return the sum of item prices.

#### Scenario: Two items
- **WHEN** the cart holds items priced 2 and 3
- **THEN** the total is 5

### Requirement: Discount code
The system SHALL take 10% off the total when the code SAVE10 is given.

#### Scenario: Valid code
- **WHEN** the total is 50 and the code is SAVE10
- **THEN** the total is 45

## Context

One discount code today; marketing may add more.

## Decision

Keep discount codes in a constant map in src/cart.js, not in a database table.

## Alternatives

- A `discounts` table: needs a migration and an admin UI we do not have.
- An env var: hides the codes from code review.

## Consequences

Adding a code needs a deploy. Revisit when there are more than a handful.

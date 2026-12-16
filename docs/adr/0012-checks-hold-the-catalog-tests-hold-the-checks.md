# ADR-0012: Checks hold the catalog, tests hold the checks

Status: accepted

## Context

ADR-0006 has a property of the catalog checked by a test in the repository. A property is held
by a check of `scripts/tools/` run over the catalog, while the tests run the checks over small
catalogs of their own to show that each check reports a breach and passes a catalog without one.
Run in the same list, a failing test of a check and a breach of the catalog were reported alike,
and the data of the tests drifted towards the catalog they were not checking.

## Decision

A property that holds across the catalog is held by a check of `scripts/tools/`, which the
pipeline runs over the catalog on every pull request. A change that breaks it fixes every skill
it reaches in the same pull request. Tests cover the code of the checks; they run apart from the
checks, over catalogs of their own.

This record supersedes ADR-0006.

## Alternatives

- **A test per property, reading the catalog.** A test and its subject become the same thing: a
  failure does not say whether the code or the catalog is wrong, and nothing tests the test.
- **Tests and checks run together, as before.** Keeps the command as it is, but reports a broken
  check and a broken catalog alike.

## Consequences

- A property becomes binding once a check holds it; until then it is a review remark.
- A pull request touching a skill may have to touch its neighbours.
- The pipeline runs the tests and the checks of the catalog as steps of their own.

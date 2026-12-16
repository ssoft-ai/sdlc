# ADR-0006: Catalog invariants run in the pipeline

Status: superseded by ADR-0012

## Context

Properties holding across the catalog, such as a work product passed between processes
appearing on the side of each process, were checked by hand in reviews and by a script kept
outside the repository. The script stopped working unnoticed, and reviews found breaks of
these properties piecemeal, pass after pass.

## Decision

A property that holds across the catalog is checked by a test in the repository, run by the
pipeline on every pull request. A change that breaks it fixes every skill it reaches in the
same pull request.

## Alternatives

- **Review by hand.** Finds breaks piecemeal and misses the rest.
- **Checks outside the repository.** Rot unseen, as the earlier script did.

## Consequences

- A property becomes binding once a test checks it; until then it is a review remark.
- A pull request touching a skill may have to touch its neighbours.

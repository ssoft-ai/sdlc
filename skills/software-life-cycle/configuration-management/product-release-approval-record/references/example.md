# Typical product release approval record

The example below is the record of a release of a small web service, kept as a comment on the issue of the release.
Follow its form: the release and its receiver first, the criteria in a table with their evidence, the decision last.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Approval of Booking API 1.5.0

| | |
|---|---|
| State | `main` at `4be19c7`, to be tagged `v1.5.0` on approval |
| Content | as version 3 of the release plan 1.5.0; no difference from the baseline |
| For | the hotels on the shared service; production, `booking.example` |
| May go out | on 2026-12-16 from 11:00, no later than 2026-12-18 |

## Criteria

| Criterion | Result | Evidence |
|---|---|---|
| TP-3 passed on the candidate | met, 14 of 14 cases | test report TR-31 on `4be19c7`, 2026-12-15 |
| No open defect that loses or doubles a booking | met | the list of open defects on 2026-12-16, 09:30 |
| The guide and the runbook are merged | not met: the runbook and the text of the guide are merged, its pictures are not | !212, !214 |

## Criteria not met

The guide goes out without its pictures: the screens changed on 2026-12-14, and the pictures are not redrawn yet.
The guests can follow the steps by the text; support was told on 2026-12-15.
Accepted by Olga Smirnova.

## Conditions

Petr Ivanov merges the pictures by 2026-12-18.

## Decision

Approved by Olga Smirnova, maintainer, on 2026-12-16 at 10:05.
````

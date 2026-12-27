# Typical product release approval record

Follow the form of the example below, and replace the content with that of the release at hand.

````markdown
# Release of Booking API 1.5.0

Commit `4be19c7`, image `sha256:9b1f64c0d27ea35184c6f90b7d3e52a8416fbc09e85d713a2f64b08c9d1e7356`, with the content of version 3 of the [release plan](plans/1.5.0.md).
For the hotels on the shared service: production, `booking.example`, from 16 December 2026, 11:00, to 18 December, 18:00.

## Decision

**Approved** by Olga Smirnova, who decides on the releases of the Booking API, on 16 December 2026 at 10:05.

Condition: Petr Ivanov merges the new pictures of the guide by 18 December.

## Criteria

| Criterion | Result | Evidence |
|---|---|---|
| the changes of the guide and the runbook are merged | **not met**: the pictures of the guide are not, and show the screens as they were before 14 December. A guest finds the button by the text, not by the picture. Accepted by Olga Smirnova | `docs!212` (text and runbook, merged), `docs!214` (pictures, open) |
| test procedure TP-3 has passed on this image | met, 14 of 14 cases | [TR-31](reports/TR-31.md), 15 December |
| support has moved a booking itself | met | note of Elena Volkova in #90, 15 December |
| no open defect loses or doubles a booking | met; #83, a wrong hour in the calendar file, does neither | [open defects](reports/open-2026-12-16.md), 16 December, 09:30 |
| the way back to 1.4.2 was tried with this image | met, 5 minutes, nothing lost | job 5127 on staging, 15 December |
````

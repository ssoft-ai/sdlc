# Typical release plan

The example below is the plan of a release of a small web service, kept as the description of its milestone.
Follow its form: a heading for each element or for elements that belong together, the duties beside the steps, the content in a list or a table, an element whose condition does not hold left out.
Replace the content with that of the project at hand.

````markdown
# Booking API 1.5.0

Version 3 of the plan, kept by Petr Ivanov. Approved by Olga Smirnova, maintainer, on 2026-12-14.
Change from version 2: #88 moved to 1.6.0, its tests are not ready.

## Release

1.5.0, a feature release: guests move a booking without cancelling it.

## Content

| Item | Request | Requirements |
|---|---|---|
| `PATCH /bookings/{id}` moves a booking | #71 | BR-14, BR-15 |
| A moved booking keeps its price | #74 | BR-16 |
| The slot is freed when a payment times out | #79, a problem report | BR-9 |

Removed: nothing. Built from the tag `v1.5.0` on `main`, set at the approval of the release.

## Known errors

A booking moved across a change of the clock shows the old hour in the calendar file (#83). Workaround: open the booking on the site.

## Associated elements

| Element | Change | Ready by |
|---|---|---|
| The guide for guests | a section on moving a booking | 2026-12-15 |
| The runbook | the step "Free a stuck slot" is dropped | 2026-12-15 |

## Dates

| Date | Step | Depends on | Who |
|---|---|---|---|
| 2026-12-14 | the content is closed | #71, #74, #79 merged | Petr Ivanov |
| 2026-12-15 | the candidate runs on staging, test procedure TP-3 | the content closed | Elena Volkova |
| 2026-12-16, 10:00 | the release is approved | the criteria below | Olga Smirnova |
| 2026-12-16, 11:00 | rollout to production | the approval | Petr Ivanov |

No release from 2026-12-19 to 2027-01-10, the high season, except a correction that cannot wait.

## Release criteria

- TP-3 passed on the candidate, with the result attached.
- No open defect that loses or doubles a booking.
- The guide and the runbook are merged.

## Environment

The service runs in two instances replaced in turn, so 1.4.2 and 1.5.0 serve requests side by side for some minutes.
1.5.0 writes the new column `moved_from`; 1.4.2 ignores it.
Nothing is unavailable.

## Backup and conversion

Petr Ivanov backs the database up to the backup server at 10:45 on 2026-12-16.
Petr Ivanov restores it by the runbook in about 20 minutes; the bookings made since are lost.
The migration `0012_moved_from` adds an empty column; no entry is converted.
It ran on a copy of the production data on 2026-12-11, the counts of the bookings before and after are equal.

## Dependents

The calendar integration reads `GET /bookings/{id}`; its answer gains the field `movedFrom`, agreed with the calendar team on 2026-12-08.

## Provision and acceptance

1. The pipeline builds the image from the tag and publishes it to the registry.
2. After the backup, the pipeline runs the migration `0012_moved_from`.
3. The pipeline replaces an instance, then the other after 15 minutes.
4. Petr Ivanov moves a test booking and checks the error rate for an hour; Olga Smirnova accepts the release.

## Taking back

- Signs: the error rate above 1 % for 5 minutes, or a booking lost or doubled.
- Olga Smirnova decides, or the person on call where she does not answer within 10 minutes.
- The pipeline deploys `v1.4.2`; the column stays, 1.4.2 works with it. Tried on staging on 2026-12-11.

## Risks

| Risk | Response |
|---|---|
| The payment provider moves its change of the timeout from 2026-12-20 to the day of the release | ask on 2026-12-15 whether the date holds |

## Communication

| Who | When | By |
|---|---|---|
| Support | 2026-12-15 | a walk through the new screen, 20 minutes |
| Guests | 2026-12-16, after the acceptance | the news on the site |

## Tracking

The milestone 1.5.0 shows the state of each item; a change not merged by 2026-12-14 moves to 1.6.0.
````

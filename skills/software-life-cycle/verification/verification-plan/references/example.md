# Typical verification plan

The example below is the plan for a feature of a small web service, kept as a page beside its requirements.
Follow its form: a heading for each element or for elements that belong together, the actions in a table, the parts left out named.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Verification of moving a booking (Booking API 1.5.0)

Version 2, 2026-12-10, kept by Elena Volkova. Approved by Olga Smirnova on 2026-12-10.
Change from version 1: the price is checked on staging too, after #74 was split.

## Scope

`PATCH /bookings/{id}` and the page "Move a booking", against BR-14, BR-15 and BR-16, to show that a moved booking is neither lost nor doubled and keeps its price.
Left out: the calendar integration; its team checks the new field `movedFrom` itself by 2026-12-14.

## Risks

| What can go wrong | Harm | So |
|---|---|---|
| A slot is sold twice when guests move at the same moment | high: a guest without a room | tested with parallel requests |
| A moved booking takes a new price | high: money | each kind of rate tested |
| The page shows the old time | low: the mail holds the right one | checked by hand |

## Actions

| Action | Covers | By | When | Recorded in |
|---|---|---|---|---|
| Unit tests of the price | BR-16, by partitions: each kind of rate; by boundaries: the day it changes | Petr Ivanov | with the change | the pipeline |
| Integration tests against PostgreSQL 15 | BR-14, BR-15, parallel moves of a slot | Petr Ivanov | with the change | the pipeline |
| Review of the change | the lock of the slot, the migration | Elena Volkova, who did not write it | before the merge | the merge request |
| Test procedure TP-3 on staging | BR-14 to BR-16 through the page | Elena Volkova | 2026-12-15, after the content is closed | the test report |

TP-3 is run by hand. A script for the page was weighed against it by its cost and by the runs it saves: it takes about three days, and the page is tried a few times a year.
Elena Volkova manages the testing and evaluates the results. The pipeline, the merge request and the test report each name the commit their results hold for.

## Environment and data

Staging runs the image of the release on an instance with a copy of the hotels and made-up guests, reset each night.
Production runs two instances, so parallel moves across instances are tested in the integration tests.

## Repetition

The pipeline runs the unit and the integration tests at each change.
TP-3 is repeated where a change after 2026-12-15 touches booking, price or the page.
A corrected defect is tested by the test that found it.

## Done when

Every action has passed, and no defect that loses or doubles a booking is open.
Testing on staging stops where a booking cannot be made at all, and starts anew with the next candidate.

## Reporting

Elena Volkova sends the test report to Olga Smirnova, who decides on the results, on 2026-12-15, before the approval of the release.
````

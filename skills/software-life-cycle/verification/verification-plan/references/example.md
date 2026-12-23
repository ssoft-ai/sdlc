# Typical verification plan

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# Does moving a booking work? Checks for the Booking API 1.5.0

`PATCH /bookings/{id}` and the page "Move a booking", against BR-14, BR-15 and BR-16.

## What is checked

| What can go wrong | Check | Who, by when | Result |
|---|---|---|---|
| Two guests move to the same slot at once, and one stands without a room (BR-14) | 50 moves to a slot at the same time, through two instances, on PostgreSQL 15: one succeeds, and 49 stay where they were | Petr Ivanov writes the test, 2 December | pipeline |
| A move that breaks off halfway loses the booking (BR-15) | the connection is cut between giving up the old slot and taking the new one: the booking stands where it was | Petr Ivanov writes the test, 2 December | pipeline |
| The same two, by a flaw no test thought of | read how the slot is locked and how the new column is added | Elena Volkova, 4 December | request !209 |
| A moved booking gets a new price, and the guest pays more than agreed (BR-16) | a move for each kind of rate, and one across the day the prices change | Petr Ivanov writes the test, 3 December | pipeline |
| A guest cannot find their way on the page and calls support | procedure TP-3 by hand on staging | Elena Volkova, 7 December, and on 15 December with the build that goes out | test report |

Staging has made-up guests and a single instance; two run only in the pipeline, as in production.

## Not checked

- The calendar integration: its team tests the new field `movedFrom` and sends us the result by 9 December. If the field is misread, a calendar shows the old day.
- How long a move takes when many book at once, such as before a holiday: a guest may have to wait.

## Enough when

Every check above has passed, the tests and TP-3 with the build that goes out, and no open fault loses or doubles a booking.

Faults can be corrected until 11 December without moving the release. Elena Volkova sends the report to Olga Smirnova on 15 December; if something is missing, Olga Smirnova decides whether the release waits.

## After a change

The pipeline runs all its tests at each change. TP-3 is done again after any change to booking, price or the page, and a fault that was corrected is tried again in the case that showed it.
````

# Typical traceability record

The example below is the record of a release of a small web service, made from the references in its tracker, its changes and its tests.
Follow its form: what it covers and how it is made, then what is missing, then a row for each requirement.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Traces of the Booking API, release 1.5.0

For commit `4be19c7`, made on 2026-12-15 by the job `traces`, and kept with the release.
The job reads the requirement in the issue, the issue in the merge request, and the requirement in the comment of a test, such as `# shows BR-15`. To change a trace, change it there. The column "Result" and the gaps are written by Elena Volkova.

Traced are the requirements the release adds, changes or corrects. The older ones were never linked; we link each when it is next touched.

## Gaps

- **BR-15 is shown on staging only with a single instance.** Moves on both instances at the same time are shown by the integration tests alone. Known to Olga Smirnova.
- **`movedFrom` in the answer of `GET /bookings/{id}` serves no requirement of ours.** Agreed with the calendar team on 2026-12-08. Olga Smirnova decides whether it becomes a requirement.
- **BR-9 has no linked test.** #79 corrected it with !207 and a test of a payment that times out, which does not name the requirement. Petr Ivanov adds the name with his next change.

## Traces

| Requirement | Comes from | Met by | Shown by | Result |
|---|---|---|---|---|
| BR-9 The slot is freed when a payment times out | #79, a problem report | !207: the end of the payment frees the slot | no linked test, see Gaps | not shown |
| BR-14 A guest can move a booking to a free slot | #71, the story of five hotels | !209: `PATCH /bookings/{id}`, the page "Move a booking" | `test_move_to_free_slot`, `test_move_to_taken_slot`, `test_stay_has_begun`; TP-3, cases 1 to 7 | met, TR-31 |
| BR-15 A moved booking is neither lost nor doubled | #71 | !209: the lock of the slot | `test_parallel_moves`, `test_connection_breaks`; TP-3, cases 8 to 11 | met, TR-31 |
| BR-16 A moved booking keeps its price | #74 | !210: the price of a move | `test_price_by_rate`, `test_price_on_change_of_rate`; TP-3, cases 12 to 14 | met, TR-31 |

In doubt: none. BR-14 changed on 2026-12-04, before its tests were written.
````

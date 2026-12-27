# Typical traceability record

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# Traces of the Booking API 1.5.0

For commit `4be19c7`, made on 15 December 2026 by the job `traces`. It reads the requirement in the issue, the issue in the merge request, and the requirement named in a test, such as `# shows BR-15`; change a trace there.

Traced are the requirements the release adds, changes or corrects, to code and tests. The older ones were never linked; we link each when it is next touched.

## Gaps

- **BR-9 has no test that names it.** !207 brought one of a payment that times out; Petr Ivanov adds the name with his next change.
- **BR-15 is shown on staging with a single instance only.** The integration tests alone show moves on both instances at once.
- **`movedFrom` in the answer of `GET /bookings/{id}` serves no requirement.** It was agreed with the calendar team on 8 December. Olga Smirnova decides whether it becomes one.

## Traces

Results are of this commit, from the report TR-31.

| Requirement | From | Met by | Shown by | Result |
|---|---|---|---|---|
| BR-9 a slot is freed when a payment times out | #79, a problem report | !207 | see Gaps | not shown |
| BR-14 a guest can move a booking to a free slot | #71, five hotels | !209: `PATCH /bookings/{id}`, the page "Move a booking" | `test_move_to_free_slot`, `test_move_to_taken_slot`; TP-3, cases 1 to 7 | met |
| BR-15 a moved booking is neither lost nor doubled | #71 | !209: the lock of the slot | `test_parallel_moves`, `test_connection_breaks`; TP-3, cases 8 to 11 | met, but see Gaps |
| BR-16 a moved booking keeps its price | #74 | !210 | `test_price_by_rate`; TP-3, cases 12 to 14 | met |

---

The answer to "What does it touch if a guest may move a booking to another hotel?":

> It changes BR-14, and with it !209, its two tests and cases 1 to 7 of TP-3. By the traces of #71 look at BR-15 too: its lock holds a slot of a single hotel. BR-16 has to be decided anew, as the other hotel has its own prices.
>
> No trace names the calendar, which reads `movedFrom`; I found it by searching its code. The mails to guests hold no traces at all, so there may be more in them.
````

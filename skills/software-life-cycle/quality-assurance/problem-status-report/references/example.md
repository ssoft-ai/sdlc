# Typical problem status report

Follow the form of the example below, and replace the content with that of the product at hand.

````markdown
# Problems of the Booking API in February 2027

Versions 1.5 and 2.0, counted on 1 March 2027, 09:00, beside 1 February, 09:00. For Olga Smirnova and Petr Ivanov only.

**None of the 8 open problems keeps a hotel from its work today. But #83 has to be corrected before the clocks change on 28 March, or arrivals show the wrong hour.**

Olga Smirnova, please decide today: who takes #83, and does it hold up 2.1.0, which comes out tomorrow and corrects #110, or go into 2.1.1 on 23 March, two weeks past its time? We propose 2.1.1; nobody has moved a booking across that night yet.

## Numbers

| Severity | Open on 1 February | Reported | Resolved | Closed otherwise | Open now |
|---|---|---|---|---|---|
| critical | 0 | 0 | 0 | 0 | 0 |
| high | 2 | 3 | 4 | 0 | 1 |
| medium | 4 | 6 | 5 | 1 | 4 |
| low | 3 | 3 | 2 | 1 | 3 |
| together | 9 | 12 | 11 | 2 | 8 |

- #108 was critical for an afternoon; Olga Smirnova set it to medium, as only we start an import.
- Closed otherwise: a duplicate, and #92, which Olga Smirnova lets stay: the printed page cuts long names.
- Open in the first week of December, January and February: 8, 6 and 9. The months differ too little to say more.
- 4 of the 11 resolved had the same cause: 2.0 renamed a field, and a place that reads it was forgotten. #112 looks for a check against that.

## Open problems

| | What it does | State | Who, by when |
|---|---|---|---|
| #110, high | a guest whose booking the desk moves gets no mail; the desk tells them | corrected, on staging | Petr Ivanov, 2 March with 2.1.0 |
| #83, medium | a booking moved across a change of the clock shows the old hour in the calendar file; the site shows the right one | cause known, **waits since 9 December**; its time ends on 9 March | nobody |
| #111, medium | the search forgets the dates when a guest goes back; they enter them again | cause sought | Petr Ivanov, no day yet |
| #108, medium | an import started twice doubles bookings; we start it once, and look | corrected in 2.0.1; closed if the import of 3 March doubles nothing | Petr Ivanov, 3 March |

The other 4 have an owner and are in time: search `problems-open`.

## How counted

The tracker, search `problems-month`: each issue of the form "Problem", vulnerabilities as a number only. Wishes and requests to support do not count. No report is unsorted.
````

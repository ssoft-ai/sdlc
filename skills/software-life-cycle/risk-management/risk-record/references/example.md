# Example of a risk register

The register of a small service, with the record of a risk that needed a decision.
The scale and the levels stand in its page "How we handle risks".
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Risks of the Booking API

As of 2027-01-19, kept by Petr Ivanov. We look at it each Monday with the plan of 2.0.

| | Risk | Likely | Harm | State | Owner | Next look |
|---|---|---|---|---|---|---|
| R-9 | Only Petr Ivanov knows the payments. If they are ill, an error there waits. | medium | high | **awaiting decision**, see below | Petr Ivanov | 2027-01-22 |
| R-8 | A hotel's own program cannot sign in once 2.0 is out | medium | low | treated until 1.5 runs beside 2.0, see below | Elena Volkova | 2027-01-28 |
| R-10 | The calendar team is late with its change, and 2.0 with it | medium | medium | watched: two working days are kept free | Petr Ivanov | 2027-01-25 |
| R-7 | Converting the bookings takes a large hotel out of service for long | - | - | closed 2027-01-13: 40,000 bookings took 24 seconds on a copy | Elena Volkova | |

## R-9: only Petr Ivanov knows the payments

Found by Elena Volkova on 2027-01-18, when Petr Ivanov was ill for a day. Concerns the payments with ExamplePay, from 2027-01-20 on.

**Risk.** Petr Ivanov alone has worked with ExamplePay. If they are away while payments fail, hotels cannot take bookings until they are back.
Likely: medium, they were away 6 days last winter. Harm: high.

| Option | Does | Costs |
|---|---|---|
| 1. Elena Volkova takes the next two errors in the payments, Petr Ivanov beside them | a second person can do it; we see it when they solve one alone | 3 days until March |
| 2. An agreement with ExamplePay for help within an hour | shorter failures, only for errors on their side | 90 EUR a month |
| Accept it | some day a day without bookings | |

**Recommended:** 1, since an error on our side is the likelier one.
**Olga Smirnova, please decide by 2027-01-22:** 1, 2 or accept? On Monday 2027-01-25 the next work on the payments begins, and it would be the first occasion.
Asked by Elena Volkova on 2027-01-19.

## R-8: a hotel's own program cannot sign in once 2.0 is out

Found by Elena Volkova on 2026-12-16. Concerns release 2.0.0 (2027-02-02).

**Risk.** 2.0 removes `POST /login`. If a hotel's own program still uses it then, the program shows no bookings, and the front desk does not know who arrives.

**Estimate, 2026-12-16.** Likely: high; the log of the last week shows 3 of the 24 hotels signing in that way. Harm: high; a front desk works by that list all day.
This is above what we accept.

| Option | Does | Costs |
|---|---|---|
| 1. Keep 1.5 running beside 2.0 until 2027-06-30 | nothing stops; the hotel moves when it is ready | 18 EUR a month, and corrections in two versions |
| 2. Ask and help each hotel before the release | makes it less likely; one of them has no one who could change its program | 3 days |
| 3. Keep `POST /login` in 2.0 | nothing stops | passwords stay, which 2.0 is to end |
| Do nothing | 3 front desks without bookings once 2.0 is out | |

Whether 2 works shows in the log: fewer hotels with `POST /login` each week.

**Recommended:** 1 and 2 together. 1 takes the harm away, 2 keeps 1.5 from living on. Asked by Elena Volkova on 2026-12-16; needed by 2026-12-18, since 2.0 is planned on it.

**Decision** of Olga Smirnova, 2026-12-17: 1 and 2, as recommended.

| Action | Who | By | State |
|---|---|---|---|
| 1.5 stays reachable beside 2.0 | Petr Ivanov | 2027-02-02 | under way |
| each hotel with its own program asked and helped | Elena Volkova | 2027-01-18 | done; one hotel moves in the week after the release |

Under way since 2026-12-17. Petr Ivanov decides how 1.5 is run beside 2.0, Elena Volkova agrees the day of its move with each hotel.

**If it happens anyway:** Petr Ivanov points the hotel's program back to 1.5, about 10 minutes. Support knows whom to call.

**Watched:** hotels signing in with `POST /login`, by the log. If it is more than one again, Elena Volkova calls them. Next look on 2027-01-28, before the release is approved.

| Date | Hotels | Likely | Harm | So we |
|---|---|---|---|---|
| 2026-12-16 | 3 | high | high | act before going on |
| 2027-01-11 | 2 | high | low, 1.5 stays | can live with it, and finish the actions |
| 2027-01-18 | 1 | medium | low | the same |
````

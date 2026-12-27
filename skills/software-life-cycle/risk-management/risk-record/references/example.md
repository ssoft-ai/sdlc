# Typical risk record

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# Risks of the Booking API

As of 19 January 2027, kept by Petr Ivanov, gone through each Monday. Likely: "high" has happened in the last year or is expected to, "low" would surprise us within a year. Harm: "high" is a hotel without its bookings for a day, "low" only we notice. High in one and not low in the other goes to Olga Smirnova.

| | Risk | Likely | Harm | State | Owner | Next look |
|---|---|---|---|---|---|---|
| R-9 | Only Petr Ivanov knows the payments: a fault there may wait while he is away, and hotels get no bookings | medium | high | **waits for a decision** | Petr Ivanov | 22 January |
| R-8 | 2.0 ends signing in by password: a hotel's own program may stop, and its desk does not see who arrives | medium | high | treated | Elena Volkova | 28 January, before 2.0 is approved |
| R-10 | One person makes the change in the calendar: it may come late, and 2.0 with it | medium | medium | watched; two days kept free | Petr Ivanov | 25 January |
| R-7 | Converting the bookings may stop a large hotel | | | closed on 13 January: 24 seconds on a copy | Elena Volkova | |

## R-9: the payments

**Basis:** he was away on 6 days last winter, and payments failed twice since July, both times our fault.

| Option | Changes | Costs, as Petr Ivanov estimates |
|---|---|---|
| 1. Elena Volkova corrects two faults put into staging, Petr Ivanov beside her | likely becomes low; we see it when she corrects a third alone | 3 days |
| 2. Petr Ivanov writes down how a payment is set right | harm becomes medium; we see it when she follows it on staging | 1 day |
| 3. Nothing | a day without bookings stays possible | none |

**Olga Smirnova, please decide by 22 January: 1, 2 or 3?** Elena Volkova recommends 1, as no page foresees each fault. She could join his next work on them, on 25 January.

**If it happens before:** support asks the hotels to take bookings by phone.

## R-8: the programs of hotels

**Basis:** hotels that sign in by password: 6 of 24 on 16 December, high and high; 2 on 18 January.

**Decision** of Olga Smirnova, 17 December: 1.5 runs beside 2.0 until 30 June, and each hotel is helped. The password does not stay in 2.0, which is to end it.

| Action | Who, by when | |
|---|---|---|
| 1.5 stays reachable | Petr Ivanov, 2 February | under way |
| each hotel asked and helped | Elena Volkova, 18 January | done |

**Watched:** the log of the sign-ins; at 3 hotels Elena Volkova calls them. If a program stops, Petr Ivanov points it to 1.5.
````

# Example of a measurement plan

Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

The plan of a small service, kept as a page beside the rules for contributors:

````markdown
# What we measure

Version 3, 2027-01-11. In force by the decision of Olga Smirnova.
Change from version 2: "lines of code per week" is gone. In a year nobody had decided anything by it.

Covers the Booking API. The platform team measures its servers; ExamplePay its payments.
How fast we take up critical problems and answer the hotels stands in the tracker, with the rules in "How we handle problems"; lost or doubled bookings in the quality plan.

## What we want to know

1. Do we keep what we have promised the hotels? Olga Smirnova: whether work on operation goes before new functions.
2. Is the service quick enough for a guest who is choosing a room? Petr Ivanov: what to speed up.
3. Do errors reach the hotels that we could have found? Olga Smirnova: whether a release needs more testing.

## Measures

| | Answers | How it is worked out | Collected |
|---|---|---|---|
| **Requests answered without an error**, % | 1 | requests answered with anything but 5xx, divided by all requests, by calendar month, at the gateway; `/health` left out | by the gateway, always |
| **Time of half the answers**, ms | 1 | of all requests in a calendar month, the time half of them stay below, at the gateway; `/health` left out | by the gateway, always |
| **Time for the free rooms**, ms | 2 | of all `GET /rooms/free` in a week, the time 95 of 100 stay below, at the gateway | by the gateway, always |
| **Errors found by hotels** | 3 | issues labelled `bug` that a hotel reported within 30 days after a release and before the next one, by release, once that time is over | Elena Volkova, on the first Monday of the month, by the search saved in the tracker |

| | Read it so | It does not show | Act when |
|---|---|---|---|
| Requests answered without an error | below 99.5 we have broken the agreement | requests that never reached us, such as when the network is down | below 99.7 in a running month: Olga Smirnova stops releases until the cause is known |
| Time of half the answers | above 300 we have broken the agreement | the slow half | above 250 for a month, since we were at 170 to 180 for a year: Petr Ivanov looks for the cause |
| Time for the free rooms | above 400 a guest notices the wait, by our test with staff of three hotels in October | slow telephones and networks of the guests | above 400 in two weeks running: Petr Ivanov looks for the cause |
| Errors found by hotels | more than in the release before is a reason to ask why, not yet a fault: a release can be larger | errors nobody reports | more than 3 for a release, the most we had in 2026: Olga Smirnova decides what is tested more in the next one |

99.7 leaves about an hour and a half of a month until the agreement is broken.

## So that the figures are right

An hour without any request in the data raises an alarm; there has never been such an hour by day.
On the first Monday Elena Volkova works out one day of "Requests answered without an error" from the log by a separate query and compares.

## Where they are

On the board "Booking", for all of us; by month for 3 years, the log behind them for half a year, as agreed with the hotels.
Olga Smirnova puts the first two into the report to the hotels each month.

Who did what is not measured, and nobody is judged by these figures.
The figures come from what runs and what we write down anyway, by the months and the releases we work in. Only the count of errors and the comparison on the first Monday take someone's time, an hour a month together.

When we change how one is worked out, it gets a new name, and both run side by side for a month.

## Are they of use?

Each January we ask of each: what did we decide by it last year? Last on 2027-01-08: one measure dropped, none added.
````

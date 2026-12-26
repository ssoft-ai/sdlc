# Example of a measurement report

Follow the form of the example nearest to the work.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

The figures of a small service for a quarter, kept as a page beside its measurement plan:

````markdown
# Booking API, January to March 2027: what the figures say

2027-04-05, by Elena Volkova, for Olga Smirnova and Petr Ivanov. Issued. By "What we measure", version 3, which says how each figure is worked out.

**We kept what we have promised the hotels. The search for free rooms has become slower since the beginning of March, and was above our limit for three weeks. Errors found by hotels are no more than before.**

## 1. Do we keep what we have promised?

Yes, in each month.

| | Agreed | We act | October to December | January | February | March |
|---|---|---|---|---|---|---|
| Requests answered without an error | 99.5 % | below 99.7 % | 99.9 % | 99.9 % | 99.9 % | 99.8 % |
| Time of half the answers | 300 ms | above 250 ms | 170 ms | 180 ms | 185 ms | 190 ms |
| Requests, in millions | | | 48.9 | 19.0 | 18.1 | 21.3 |

The time of half the answers has grown by 20 ms since autumn, and the requests with it. Which of our changes had a part in that, these figures do not tell.

## 2. Is the service quick enough for a guest choosing a room?

Since March no longer always. Time that 95 of 100 searches stay below, by week, in ms, from about a million searches a week:

| Weeks from | |
|---|---|
| 01-04 to 02-22 | 340, 345, 350, 350, 355, 350, 350, 360 |
| 03-01 to 03-29 | 385, **405**, **410**, **405**, 395 |

We act above 400 in two weeks running; that was so from 2027-03-08 on. Petr Ivanov has been looking for the cause since 2027-03-22.

Two things changed on the first days of March: 2.1.0 went out on 2027-03-02 with the page for groups, and two hotels were added on 2027-03-01. Without the requests of these two hotels the week of 03-15 shows 405 in place of 410, so they explain little. That it is the page for groups is likely and not shown.
395 in the last week is no sign of a turn: the figure moves by up to 10 from week to week anyway.

## 3. Do errors reach the hotels that we could have found?

| Release | Errors found by hotels | Counted |
|---|---|---|
| 1.5.1 | 3 | 2026-12-21 to 2027-01-20 |
| 2.0.0 | 2 | 2027-02-02 to 2027-03-02, when 2.1.0 came |
| 2.1.0 | 2 | 2027-03-02 to 2027-04-01 |

None above the 3 we allow for a release. Differences this small say nothing about our testing.

## How far the figures can be relied on

- On Sunday, 2027-03-14, the gateway wrote no log from 02:10 to 03:25, as the platform team replaced it. The alarm came. These 75 minutes are in none of the figures; whether guests met errors then we do not know. The hotels reported none.
- On 2027-04-05 I worked out 2027-03-17 from the log by the separate query: 99.87 % of 690,000 requests, as on the board.
- Requests that never reached us are not in the figures.

The values are on the board "Booking" for 3 years, the log of the quarter for half a year. Queries: `measures/` in the repository.

## What follows

Petr Ivanov tells by 2027-04-12 whether the page for groups is the cause. Olga Smirnova then decides whether the search is made quicker in 2.2 or the limit is thought over.
````

An answer to a question, given in the tracker:

````markdown
> Is the pipeline faster since we keep the packages between the runs?

Yes: half of the runs are done within 9 minutes, before it was 14.

That is from the last 20 runs on `main` before 2027-03-08 and the first 20 after it, by the times the pipeline keeps. Before they took 13 to 16 minutes, now 18 of the 20 took 8 to 11, so it is no chance. The build server was the same; the tests grew by 12 in that time, which can only have made it slower. The other 2 took 14: they came after a change of the packages.
````

The values as a job keeps them, for whoever needs them later:

````markdown
`measures/coverage.csv`: share of the lines of `booking/` the tests run through, in %, by `coverage` 7.6 in the pipeline on each merge to `main`. Generated code is left out. Kept as long as the repository.

| date | commit | run | lines | run through | value |
|---|---|---|---|---|---|
| 2027-03-30 | `c41d9e0` | 6120 | 5210 | 4387 | 84.2 |
| 2027-03-31 | `07fa3b8` | 6127 | 5236 | 4409 | 84.2 |
| 2027-04-01 | `3b60ad2` | 6131 | - | - | no value: the tests were stopped |
| 2027-04-02 | `e95b1c7` | 6138 | 5241 | 4434 | 84.6 |
````

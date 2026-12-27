# Typical measurement report

Follow the form of the example below, and replace the content with that of the measurement at hand.

````markdown
# Booking API, January to March 2027

By Elena Volkova, 5 April 2027, for Olga Smirnova. The service in use; how each figure is worked out stands in "What we measure", version 3.

- **We kept what we have promised the hotels,** in each month.
- **The search for free rooms is slower since March,** and was above our limit for three weeks. Petr Ivanov tells by 12 April whether version 2.1.0 is the cause; Olga Smirnova then decides.

## What we have promised

| | Promised | We act | October to December | January | February | March |
|---|---|---|---|---|---|---|
| Requests answered without an error | 99.5 % | below 99.7 % | 99.9 % | 99.9 % | 99.9 % | 99.8 % |
| Half of the answers come within | 300 ms | above 250 ms | 170 ms | 180 ms | 185 ms | 190 ms |
| Requests, in millions | | | 48.9 | 19.0 | 18.1 | 21.3 |

The time has grown since autumn, and so have the monthly requests; whether the one comes from the other, the figures do not show.

## The search for free rooms

95 of 100 searches come within, in ms, by week, of about a million a week. We act above 400 in two weeks running.

| Weeks from | |
|---|---|
| 4 January to 22 February | 340, 345, 350, 350, 355, 350, 350, 360 |
| 1 to 29 March, the last until 4 April | 385, **405**, **410**, **405**, 395 |

From week to week the figure moves by up to 10 anyway: March is no chance, and 395 no turn yet. Two hotels were added on 1 March; without them the week of 15 March shows 405, so they explain little. Version 2.1.0 went out on 2 March; that it is the cause is supposed, not shown.

## How far the figures hold

- On 14 March nothing was logged from 02:10 to 03:25. These 75 minutes are in no figure; whether guests met errors then is not known.
- Requests that never reached us are not counted.
- 17 March, worked out again from the log, agrees with the board: 99.87 % of 690,000.

The values stay on the board "Booking" for three years.

---

*The answer to a question, in the tracker:*

> Is the pipeline faster since we keep the packages between the runs?

Yes: half of the runs are done within 9 minutes, before it was 14. These are the last 20 runs on `main` before 8 March and the first 20 after it, by the times the pipeline keeps. Before, they took 13 to 16 minutes; now 18 took 8 to 11, and the 2 after a change of the packages 14. The build server was the same.
````

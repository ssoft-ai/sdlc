# Typical infrastructure servicing records

The first example below is the record of the build servers and the workshop of a small company, as it stands after a quarter.
Follow its form: what is overdue at the top, then what is due, then what was done with what was found, then the last look at the whole, then the spare parts.
The second is the logbook of a single device, kept beside it.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Build servers and workshop: due and done

In `build-config`, `SERVICING.md`. The servers are kept by Marek Dahl, the workshop by Lena Brandt. As of 2028-04-03.
Not in here: the platform under our service, which has its own calendar; the terminals at the hotels; the backups, which stand in "What was backed up, and what was brought back".
Each line of "Due" is also an issue with its day; Petr Ivanov gets those of Marek Dahl while he is away.

**Overdue: nothing.** The extinguisher was missed in March; it was looked at on 03-30.

## Due

| | What | How often | Last | Next | Who |
|---|---|---|---|---|---|
| `build-1`, `build-2` | the certificate they sign in with at the repository host | every 90 days, renewed 14 days before the end | 03-14 | 05-29 | Marek Dahl |
| | old images deleted, by a job | first Monday of a month; `build-2` each Monday from 04-10 on | 04-03 | 04-10 | the job; Marek Dahl looks in the quarter |
| `build-1` | dust out of the filter, both disks tested | half a year | 02-01 | 08-01 | Marek Dahl |
| each | set up anew by the page alone | once a year | 02-24, `build-2` | 2029-02 | someone who has not done it |
| all | held against what we ask of them | the first Monday of a quarter | 04-03 | 07-03 | Petr Ivanov |
| workshop | both circuits measured, asked for by our insurance | once a year | 03-28 | 2029-03 | Lena Brandt, an electrician |
| | extinguisher looked at | half a year | 03-30, due 03-15 | 09-15 | Lena Brandt |
| temperature logger D-04 | calibrated by its maker | once a year | 2027-06-08 | 05-22, sent in | Lena Brandt |

## Done

| Day | | Found, and done | By | Shown by | Gone for |
|---|---|---|---|---|---|
| 01-11, 09:20, to 01-12, 15:40 | `build-1` | no power. Power supply burnt, replaced; before 500 W, now 550 W. Filter full of dust, which may be the cause | Ferrant Computers, Marek Dahl | two hours of full load, `repair-2028-01-12.txt`. What we do against its cause: "So that it does not happen again", the filter each half year | 30 hours 20 minutes; told in all channels at 09:35 |
| 01-28 | cabinet in North | a power supply and a disk to keep | Marek Dahl | the list below | - |
| 02-01 | `build-1` | filter cleaned, a thin layer after three weeks. Both disks without an error, 42,500 hours | Marek Dahl | the output in `disks/` | an hour, told the day before |
| 02-29 | `build-1` | switched off on purpose from 10:00 to 11:00 | Marek Dahl | `build-2` took the next job after 6 minutes | an hour, told the day before |
| 03-14 | both | certificate renewed, good until 06-12 | Marek Dahl | the job `selftest` on both | - |
| 03-28 | workshop | both circuits measured, no fault | Volt & Sons, electricians, with Lena Brandt | their report, `files/workshop/2028-03-28` | bench 1 and 2 an hour each |
| 03-30 | workshop | extinguisher looked at, full. Two weeks late: the line had no issue. It has one now | Lena Brandt | the mark on its label | - |
| 04-03 | both | 61 GB of old images deleted | the job | its log | - |

## Held against what we ask of them, 2028-04-03

Petr Ivanov, against "What our build servers have to do", version 1. March: 187 changes of all products.

| | Found | |
|---|---|---|
| B-1 result within 15 minutes | 171 of 187, that is 91 in 100 | met, by little |
| B-2 three at the same time | the longest wait was 3 minutes | met |
| B-3 one machine gone | tried on 02-29 | met |
| B-4 the same version | the nightly comparison, no difference | met |
| B-5, B-6 key, reached from outside | a search through the logs, a look from outside, both 04-03 | met |
| B-7, B-8 set up anew | 02-24, by Nora Lindqvist, in an hour and a half | met |
| B-9 a failure seen from home | nobody has asked for help | met |
| B-10, B-11 taken up within an hour, told before | no fault since 01-12; work told before each time | met |

**What it calls for**
- `build-2` was 78 % full on 04-03 before the job ran. Old images go each Monday there. Marek Dahl, by 04-10.
- 12 of the 16 slow changes were those of the calendar, with tests that run one after the other. Not a matter of the machines; Jana Kovac knows since 04-03.
- The disks of `build-1` are five years old. If one fails, the other goes on; both at once would cost us speed and no data. In our list of risks since 04-03.

## Spare parts and tools

| For | | There | At least | Where | |
|---|---|---|---|---|---|
| `build-1` | power supply 550 W | 1 | 1 | cabinet in North | |
| | disk 1 TB | 1 | 1 | the same | |
| the terminals | key dispenser CardFeed 60 | 1 | 1 | workshop, cabinet 2 | put on 24 V each half year, last 02-07 |
| | feed roller | 2 | 2 | the same, in the dark | good until 2030-07 |
| the workshop | trolley, lamp with magnifier, meter D-02 | 1 each | - | workshop | |

Counted on 2028-04-03 by Marek Dahl and Lena Brandt.
````

````markdown
# Logbook: printer for key cards, P-02, at the desk of the workshop

Write a line whenever you do something to it. Lena Brandt looks through it in January.
**Due:** clean the head with every new ribbon.

| Day | What I found, what I did | Who |
|---|---|---|
| 2027-10-04 | new ribbon, head cleaned | Lena Brandt |
| 2027-11-22 | pale stripe on the left; head cleaned, better | Petr Ivanov |
| 2027-12-06 | stripe again. Head is worn: 9,800 cards, the maker says 10,000. New one ordered. **Until then only for trials** | Lena Brandt |
| 2027-12-14 | new head in, ten cards printed, all clean | Lena Brandt |
| some day in January | new ribbon - *entered on 2028-01-24, the box was empty; nobody remembers the day or whether the head was cleaned. Cleaned today* | Lena Brandt |
````

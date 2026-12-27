# Typical reuse evaluation report

Follow the form of the example below, and replace the content with that of the organization at hand.

````markdown
# Does sharing parts across our products pay?

May to December 2027. By Olga Smirnova for Jonas Weber, 10 January 2028.

**Sharing does what it is for: the hour is right in every product. In days it has not paid, and will not in 2028 either.** We advise to go on for the hotels' sake. Please decide on the proposals by 21 January.

## Goals

| Goal | Found | |
|---|---|---|
| no hotel reports a wrong hour after October | none did; in March three had | reached |
| three products take the hour from the same part by 31 July | since 22 July | reached |
| questions and faults take the keepers at most 3 days a year | 5 | missed |

## Who uses what

| Part | Used by | How it goes |
|---|---|---|
| `hoteltime`, the hour at a hotel | Booking API since 30 June and calendar since 22 July, both now 1.1; terminal since 28 June, still 1.0 | "Two places less to correct." The calendar heard of 1.1 by chance; the terminal needs nothing from it |
| `hotel-samples`, made-up hotels for tests | terminal since 27 September, arrivals app since 8 November, both 1.0 | "I would not have thought of a guest with three rooms" |
| `runbook-template` | only the Booking API, where it comes from | the calendar had one |

## Cost and gain, in days

| | Spent | Saved, as those estimate who would have done it |
|---|---|---|
| `hoteltime` | 5 to make, 4 to move two products | 5, Lena Brandt: writing it for the terminal; 3, Jana Kovac: correcting that of the calendar |
| `hotel-samples` | 2 | 4, Lena Brandt, and 2, Elena Volkova: making up bookings |
| `runbook-template` | 1 | none |
| questions and faults | 5, and as many each year | |
| **Together** | **17** | **14** |

What a right hour spares the hotels is not counted.

## Proposed

| | Why | Days in 2028, as the keepers estimate |
|---|---|---|
| 1. Go on | three products rest on `hoteltime`; without it each corrects the hour itself | costs 5 |
| 2. Give `hotel-samples` guests who pay in another currency | the arrivals app needs them from March, and would make them up itself | costs 2, saves 3 |
| 3. Have the list of uses report each new version to its products | the calendar took 1.1 two weeks late | costs half a day |
| 4. Drop `runbook-template` on 30 June, unless a second product has it | it serves only the Booking API, which keeps its own | |

## What this rests on

The use comes from the lock files of the four products, for the template from asking them; the days spent from the tracker, for questions and faults from the keepers. Whether a ready part would have done was not looked at.
````

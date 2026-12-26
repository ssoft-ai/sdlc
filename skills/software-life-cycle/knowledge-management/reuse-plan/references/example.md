# Typical reuse plan

Follow the form of the example below, and replace the content with that of the organization at hand.

````markdown
# What our products share

**What several of our products need, we make once.** For the Booking API, the calendar and the terminal, since 12 May 2027; Jonas Weber backs it.

We begin with the time and the night at a hotel: when the clock changed on 28 March, the calendar and the Booking API showed arrivals at the wrong hour. What the platform team runs is left out.

## Goals

| By | Reached |
|---|---|
| 31 July 2027 | all three products take the time and the night from the same part |
| 30 November 2027 | no hotel has reported a wrong hour after the clock changed on 31 October |

## What is shared

A part is chosen when a product has it, another needs it within half a year, and a mistake in it would harm a hotel.

| Part | Comes from | Used by | Kept by |
|---|---|---|---|
| `hoteltime`, the time and the night at a hotel | the Booking API | all three | Petr Ivanov; stand-in Lena Brandt |

## What a project does

1. Before you write something about nights or the clock, look into the list in the repository `shelf`.
2. A part fits: take it unchanged.
3. Something is missing or wrong: open an issue there; the keeper answers within 2 working days.
4. It does not fit, or the answer comes too late: write your own, without asking, and put the reason into the issue.
5. Take a new version with your next release; the earlier one is corrected for 3 more months.
6. You have what another product needs: offer it there.

## Work and cost

| | Who | Days | By |
|---|---|---|---|
| set up the list and the registry | Elena Volkova | 1 | 26 May |
| take `hoteltime` out of the Booking API, tested over a change of the clock | Petr Ivanov | 5 | 4 June |
| the terminal takes it | Lena Brandt | 1 | 25 June |
| the calendar takes it | Jana Kovac | 2 | 16 July |
| questions and faults | Petr Ivanov | 2 | 31 December |
| the look back | Olga Smirnova | 1 | 17 January 2028 |
| **together** | | **12** | |

Petr Ivanov's and Elena Volkova's days come off the Booking API 2.3, the others off their own product. From 2028 the part costs 3 days a year, Petr Ivanov estimates. The terminal need not write its own, 5 days, Lena Brandt estimates, and the calendar need not be corrected at each change of the clock, 3 days, Jana Kovac estimates. So it has paid after the change in the spring of 2029; until then it is worth it to us that no guest stands before a closed door for a wrong hour.

## Looking back

Elena Volkova notes in the list who uses which version. Olga Smirnova reports the goals, the days and the reasons for writing one's own; Jonas Weber decides whether we go on.
````

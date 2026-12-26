# Typical process control plan

The example below is the plan of a small team that watches a single figure of its work.
Follow its form: what it is for and why this process, then the measure, the chart and its limits, then what is done at a signal.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Is a review slow, or only slower than last week?

Booking API. Version 2, 2028-01-17, by Elena Volkova. In force by the decision of Olga Smirnova of the same day.
Change from version 1 of 2027-11-08: the limits are worked out from 19 weeks and no longer on trial.

**A week in which half of the changes are merged within 19 working hours is an ordinary one. Above that something has happened, and we look what.**

Last September, after a week of 14 hours, we talked for an hour about whether the new limit of 500 lines was to blame. It was chance. This page is there so that we look for a cause when there is one, and leave it when there is none.

## Why the review

A correction should reach the hotels within two weeks. We looked at what could be steered by figures:

| | Changes | How much it moves the goal | |
|---|---|---|---|
| review of a change | 5 a week | an hour more of waiting is an hour later at the hotel, as the 14 corrections since August show: nothing else goes on meanwhile. Since August between 7 and 27 hours | **chosen** |
| run of the pipeline | 40 a week | 9 minutes, and 14 after a change of the packages | no: hardly moves it |
| handling of problems | 2 a week | much, a day and more | not yet: too few for limits; Elena Volkova looks at each |
| releasing | every few weeks | much | no: too few, and each by its own plan |

We expect to see within a week, not after a quarter, that something holds the reviews up. Steered by figures is what comes several times a week, goes the same way each time and moves a goal.

## What is charted

**Working hours from the request for review to the merge, half of the changes of a week.** A working day has 8 hours, 08:00 to 16:00, Monday to Friday, without holidays. A change belongs to the week it is merged in. Urgent corrections merged on the word of a maintainer are left out: they go another way.
From the tracker, by the search "review-time"; the job `chart-review` adds the value each Monday at 07:00.

A chart of single values with the range from week to week: there is a single value a week, and we have few. It takes for granted that a week does not depend on the week before. We looked, and saw no sign of it.

## The limits

| | On trial, from 2027-11-08 | In force, from 2028-01-17 |
|---|---|---|
| worked out from | 11 weeks from 08-23 to 11-01 | 19 weeks from 08-23 to 01-10 |
| centre | 11.5 | 11.1 |
| mean range from week to week | 3.9 | 3.2 |
| upper limit | 21.8 | **19.5** |
| lower limit | 1.1 | **2.6** |

The limits are the centre and 2.66 times the mean range on both sides.

The weeks from 2027-08-23 on, in hours; the changes merged in brackets:

12 (5), 9 (4), 14 (6), 10 (5), 11 (4), 13 (6), 9 (5), 16 (7), 11 (5), 8 (4), 13 (6), **27 (6)**, 12 (5), 10 (4), 12 (6), 11 (5), 13 (5), 8 (4), 7 (3), 11 (5)

Left out are the week of 11-08, whose cause is known and removed, and the week of 12-27, in which nobody worked.

**What we want** is 16 hours, two working days, by month. The process does that as it runs: its centre is 11. A single week of 17 is no miss, and nothing to look into.

## A signal, and what we do

- a week above 19.5 or below 2.6
- 8 weeks running on the same side of 11.1

The job writes it into `#booking`. Elena Volkova looks the same day at the changes of the week, asks those who took part, and writes the cause here within three working days. Where it can come again, we remove it. A signal on the good side is looked into in the same way: we may want to keep its cause.
No signal: we do nothing about a single week. If we want the centre lower, we have to change how we review, by a proposal `how-we-work`.
Olga Smirnova answers for the process and is told of each signal.

| Signal | Cause | Done | Since then |
|---|---|---|---|
| week of 2027-11-08, 27 hours | Petr Ivanov tried out the arrivals app for the whole week; Elena Volkova reviewed alone | since 2027-11-22 Nora Lindqvist reviews when one of the two is away | in the week of 12-13 Petr Ivanov was away again: 13 hours |

## How long will it take next week?

We use this when someone is going to be away: **hours = 1 + 2 times the changes for each two reviewers**, so for 6 changes 13 hours.

- **Why a line:** the more changes wait, the longer the last one does. It fits what we see, and nobody needs a tool for it.
- **From:** 13 weeks from 08-23 to 11-22, without the week of 11-08. By a line through them it is 0.9 and 2.1; we have rounded.
- **Tried on:** the 6 weeks after that. It was off by 2 hours at most, as in the weeks it was made from.
- **Holds for:** 3 to 7 changes a week and two people reviewing. With a single reviewer the 6 changes count like 12: that gives 25, and 27 it was. That is a single case.

## Working it out anew

Elena Volkova works out the limits and the line anew when we review in another way, such as with a third person all the time, and has a new row above with the reason. The first weeks after that are on trial, until there are about 20.
Without such a change we look each January whether they still fit. We never move a limit because it raises a signal.

## Who sees it

The chart is on the board "Booking", for all of us; Olga Smirnova gets it with the figures of the quarter. The values and this page stay in `measures/review-time/`, the former limits with them.
It shows weeks, not people, and says nothing about who was slow.
````

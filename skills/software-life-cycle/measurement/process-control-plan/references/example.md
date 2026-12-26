# Typical process control plan

Follow the form of the example below, and replace the content with that of the process at hand.

````markdown
# How long a change waits for its review

Booking API. Limits in force since 17 January 2028, by the decision of Olga Smirnova.

**A week in which half of the changes are merged within 3 to 19 working hours is an ordinary one.** Beyond that something has happened, and we look what.

A correction should reach the hotels within two weeks. An hour more of waiting is an hour later there, as the 14 corrections since August show; the other steps hardly vary or come too seldom to chart. Olga Smirnova wants 16 hours at most as the mean of a month; the process does that.

## What is charted

The working hours, 8 a day, from the request for review to the merge, within which half of the changes of a week are merged. A change belongs to the week it is merged in. Urgent corrections are left out: they go another way.

The job `chart-review` adds the value each Monday from the tracker. Values and chart lie in `measures/review-time/`, open to all of us. It is a chart of single values.

## Limits

| | On trial, from 8 November 2027 | In force |
|---|---|---|
| from | the 11 weeks from 23 August | the 19 weeks from 23 August to 10 January |
| centre | 11.45 | 11.05 |
| mean change from week to week | 3.90 | 3.17 |
| lower limit | 1.1 | **2.6** |
| upper limit | 21.8 | **19.5** |

Limits: the centre and 2.66 times the mean change on both sides. Left out: the week of 8 November, whose cause is removed, and that of 27 December, in which nobody worked.

## At a signal

A signal is a week outside the limits, or 8 weeks running on the same side of the centre.

The job writes it into `#booking`. Elena Volkova asks those who took part the same day, and enters the cause here within three working days. What can come again we remove; what did good we keep. Olga Smirnova hears of each signal.

We work the limits out anew when we review in another way, on trial until there are about 20 weeks. Each January Elena Volkova looks whether they still fit.

## Signals so far

| Week | Cause | Done | Since |
|---|---|---|---|
| 8 November 2027, 27 hours | Elena Volkova reviewed alone, as Petr Ivanov was on another task all week | since 22 November Nora Lindqvist reviews when one of the two is away | week of 13 December, Petr Ivanov away again: 13 hours |
````

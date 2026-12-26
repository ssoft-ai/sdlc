# Example of a process improvement report

Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

The report on an improvement of a small team, kept beside its plan:

````markdown
# Do changes still wait for their review?

2027-06-07, by Elena Volkova with Petr Ivanov, for Olga Smirnova. Issued.

**No longer. Half of the changes are now merged within 1.5 working days; before it was 4, and 2 was the goal. Most of the gain came with looking over each request the same day; how much of it the quieter season explains we cannot say. The limit of 300 lines brought little and missed its goal, and we propose to loosen it.**

It covers the 71 changes of the Booking API merged from 2027-02-22 to 2027-05-31, against the 58 from 2026-11-01 to 2027-01-31.

## What happened

| | Before | From 02-22, looked over the same day | From 03-15, 300 lines as well | Goal |
|---|---|---|---|---|
| Working days from the request to the merge, half of the changes | 4 | 2 | 1.5 | 2 |
| Changes merged | 58 | 15 | 56 | |
| Changes above 300 lines | 21 of 58 | 5 of 15 | 7 of 56 | fewer than 1 in 10 |

The goal for large changes was missed: 7 of 56 is 1 in 8.

Errors found by hotels: 3 for 1.5.1, 2 for 2.0.0 and 2 for 2.1.0 before, 3 for 2.2.0 since. That is within the 3 we allowed, but a single release shows little.

The 7 large ones had a reason written each time. 5 of them were conversions of the data, which cannot be split.

## What we noticed besides

- Petr Ivanov spends about an hour a week on splitting. In 6 of 20 split changes the reviewer had to open the other parts to understand the one.
- The line "What this is for" has been filled in for all but 4. Nobody has asked since what a change is for.
- Reviews take about 25 minutes a day, as planned. Setting up the check in the pipeline took half a day, as planned.

## What the figures do not show

From February to May the hotels ask for less than in autumn, so we had more time for reviews. How much of the gain comes from that we cannot say before the next high season is over.
15 changes in the first three weeks are few.

The times are from the tracker, by the search "review-time" saved there. The conversations with each other are from the first Mondays; notes in `#booking`.

## We propose

1. Keep the look over the same working day. The time fell when it began, and it costs little.
2. Loosen the limit: 500 lines, and none for conversions of the data. 12 of the 20 changes we split had between 300 and 500 lines.
3. Look at the time again after the high season, on 2028-01-17.

The calendar team has the same trouble with changes nobody sees. Jana Kovac gets this page.

## Decided

2027-06-07, Olga Smirnova: 1 and 3 as proposed. 2 for three months, then we see whether the time goes up. "Review of a change" is changed accordingly in version 5.
````

An answer to a question, given in the tracker:

````markdown
> Has it helped to begin the release notes earlier?

Yes, as far as two releases show. For 2.1.0 and 2.2.0 nothing was missing in the notes; for 2.0.0 two entries were. They took Elena Volkova about as long as before. I compared the notes with the merged changes; what the hotels think of them I have not asked.
````

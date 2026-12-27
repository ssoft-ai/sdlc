# Typical process improvement report

Follow the form of the example below, and replace the content with that of the team at hand.

````markdown
# Do changes still wait for their review?

For Olga Smirnova, by Elena Volkova with Petr Ivanov, 5 July 2027

**No longer: half of the changes are now merged within 1.5 working days, and 2 was wanted.** Most of it came when we began to look over each request the same day, in a quieter season too. The limit of 300 lines has added little, missed its goal and makes work. Please decide whether we loosen it, as proposed below.

## Figures

From the tracker, search "review-time", for the changes of the Booking API.

| | November to January, 58 changes | 22 February to 4 April, looked over the same day, 24 | June, the third month with the limit, 20 | Wanted |
|---|---|---|---|---|
| half / nine in ten are merged within | 4 / 9 working days | 2 / 5 | 1.5 / 4 | 2 for half |
| looked over the same working day | 22 | 21 | 19 | 9 of 10 |
| more than 300 lines | 21 | 8 | **3** | 1 of 10 at most |
| faults the hotels found in a release | 3 at most | 2 | 3 | 3 at most |

## What explains them

- The time fell when the look on the same day began, six weeks before the limit.
- The 3 large changes in June were conversions of data, which cannot be split.
- Since 5 April we have split 20 changes. 12 of them had fewer than 500 lines, and in 6 the reviewer had to open the other parts to understand one.
- Both reviewers find small changes quicker to read. Reviews take the half hour a day that was planned.

## What this does not show

From February to June the hotels ask for less than in autumn, and we had more time. How much of the gain comes from that shows only after the next high season. Two releases say little about faults.

## Proposed

1. Keep the look on the same day: the time fell with it, and it costs little.
2. Loosen the limit to 500 lines, with none for conversions of data: more than half of the splitting falls away.
3. Look at the time again on 7 February 2028, for November to January, the next high season.

---

> Has it helped to begin the release notes earlier?

It looks so, from two releases: nothing was missing in the notes of 2.1.0 and 2.2.0, while 2.0.0 lacked two entries. I held them against the merged changes. What the hotels think of them I have not asked.
````

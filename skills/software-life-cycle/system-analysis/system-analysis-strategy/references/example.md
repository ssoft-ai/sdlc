# Typical system analysis strategy

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# What we find out before we decide: Booking API

Holds from 21 April 2027.

## Estimate or more?

Write down the lowest and the highest value. If the decision is the same for both, the estimate is enough. What the connection to the portals costs a year stays an estimate: by 300 as by 900 EUR we would take it. Whether hotels want the pages in French is not looked into: no decision before the summer hangs on it.

## Questions

| | Decision | It turns at | How | Who, by when, at most; if not |
|---|---|---|---|---|
| 1. Does ExamplePay give back a part of a payment? | whether a guest can shorten a stay in 2.3.0; Olga Smirnova, 7 May | yes or no | pay 2 EUR and take 1 back, on a real account | Elena Volkova, 4 May, 1 day; it waits for 2.4.0 |
| 2. How often is a room sold twice when we read the calendars of the portals every 15 minutes, not at once? | which connection goes into 2.3.0; Olga Smirnova, 21 May | once a month, all hotels together | count in the bookings of 2026 how often a room went here and at a portal within 15 minutes | Petr Ivanov, 18 May, 3 days; 2.3.0 connects the small hotels only |
| 3. Are the old bookings of a hotel read in right? | whether it moves over to us; Elena Volkova, for each hotel | a wrong one among 200 | 200 bookings drawn by lot, held against the old program by hand | whoever reads them in, 3 days before the move, half a day; the move waits |

1 comes first: with a no, 2.3.0 is planned anew.

## How we go about it

- Before the first count, write into the issue of the decision what you take for granted. Whoever decides agrees.
- Two people count the first month apart from each other. Where they differ, the way of counting is not clear yet: put it right before the rest.
- Draw the bookings by lot, not from the top of the list: the newest are mostly right.
- The result goes into the issue too, with the day up to which the data reach. Somebody who did not count reads it before the decision.

## What is missing

| | Who, by when |
|---|---|
| a real account at ExamplePay: that for tests accepts everything | Olga Smirnova, 30 April |
| the bookings of the portals for 2026, without the names of guests | Elena Volkova, 7 May |

## What can mislead

- In 2026 fewer hotels sold by a portal than do now, and the count comes out too good. It is reckoned up to the hotels of today.
- The portals round the time to five minutes, and the count comes out too bad. A pair at the very edge of the 15 minutes is counted apart.
````

# Typical validation report

The example below is the report of a trial of a feature of a small web service with the people who will use it.
Follow its form: the conclusion first, then each criterion with what was observed, then the problems by their weight.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Receptionists book for a group: result of the trial

Page "Group booking", build of 2.1.0, commit `a91c3e2`. Tried from 2027-02-15 to 2027-02-17 at three hotels by Elena Volkova and Petr Ivanov.
Issued on 2027-02-18 to Olga Smirnova and the three hotels.

**The page does not serve its use yet. Three of six receptionists booked the group rightly and alone; two booked a wrong night and did not notice.**

It concerns the need SN-7, "a group is booked within a call".

## Criteria, set on 2027-02-10

| Criterion | Observed | Met |
|---|---|---|
| at least 5 of 6 book a group of eight in 5 minutes without help | 3 of 6, in 2:40 to 4:30; two booked a wrong night, one needed a hint after 4:10 | no |
| no one ends with rooms booked twice or on a wrong date | 2 of 6 booked until the 8th in place of the 7th | no |

Six sessions of 30 minutes with six receptionists, two of them in their first year, at their own desks, by version 2 of the procedure VP-2. The notes and the recordings are in the folder of the trial.

## Problems, the heaviest first

1. **The last night is misread** (#96). The page asks for the "last night". Two receptionists entered the day of the departure, and four the night before. The group would be charged a night too many.
2. **Two sharing a room are hard to enter** (#98). One receptionist looked for it for 2 minutes and needed the hint. The choice stands behind "More".
3. **Taking a room off is hard to find** (#97). 4 of 6 opened the booking of a single guest first. All of them found the way alone, the slowest in 1:50.

## Speaking against this

One of the two noticed the price and said it seemed high. At a real desk they might have asked the caller.

## Limits

Elena Volkova played the caller, the guests were made up, and no other guest waited at the desk. The times do not show how long a real call takes.
Six people do not tell how many of all receptionists will misread the date.

## Not shown

Booking on a phone: the page for phones is not ready. Whether receptionists can do it there stays unknown.

## Proposed

Ask for the "day of departure", as the page for a single guest does, and try task 1 with three other receptionists on 2027-02-19, before the content of 2.1.0 is closed.

## Decision

Olga Smirnova, 2027-02-18: corrected and tried again as proposed. The page is not accepted yet.
````

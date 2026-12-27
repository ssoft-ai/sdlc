# Typical verification report

Follow the form of the example below, and replace the content with that of the product at hand.

````markdown
# Moving a booking, Booking API 1.5.0

Commit `4be19c7`, against BR-14 to BR-16, checked on 15 December 2026 by Elena Volkova.

**A moved booking is neither lost nor doubled, and keeps its price: BR-14 to BR-16 are met. Whether the calendar integration reads it is not shown.** Nothing open loses or doubles a booking, so the release can go out as planned tomorrow at 11:00. If it waits for the calendar's team, the next slot is 17 December.

## What failed

| | For whom | State | Proposed |
|---|---|---|---|
| A booking moved across the change of the clock stands an hour off in the calendar file | hotels that use the file; guests see the right time on the site and in the mail | known before these checks, open, #83 | release with it, and name it in the news of the release |
| Case 9 of TP-3, the list of free slots, failed at 09:10 and passed at 09:45 | nobody: the account of its hotel on staging had run out the day before, and was renewed at 09:40 | staging, not the product | have the accounts of staging run without an end |

## Not shown

- The calendar integration with the new field `movedFrom`. Its team has not sent the result it had promised for 9 December. If the field is misread, a calendar shows the old day.
- How long a move takes when many book at once, left out by the plan: a guest may have to wait.

## What was checked

| | Covers | Result | Record |
|---|---|---|---|
| Tests of the price | BR-16 | 24 of 24 passed | pipeline 5120 |
| Tests against PostgreSQL 15, with 50 moves to a slot at once | BR-14, BR-15 | 18 of 18 passed | pipeline 5120 |
| Review of the lock and of the new column | BR-14, BR-15 | passed on 4 December after a correction; neither has changed since | !209 |
| TP-3 on staging | BR-14 to BR-16, by the page | 14 of 14 passed, case 9 as told above | `tp-3-2026-12-15.log` |
````

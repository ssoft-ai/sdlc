# Typical quality records

The first example below is a series of records of the same check, kept as a page to which an entry is added each month.
Follow its form: what holds for every entry once at the top, then the newest entry in full, then the earlier ones in a table.
The second is the record of a single check of a document, kept as a comment of the merge request.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# The backup of the Booking API, restored on staging

A part of the runbook. The quality plan, version 3, asks for it on the first Monday of each month, and for an entry here. Done as the section "Backup" says, after staging has been emptied. The times are also what "If the Booking API is gone" counts on in its step 3.

| It passes when | |
|---|---|
| all bookings are there | the count the restore prints is that of `backup list booking` |
| they can be used | a booking of the day before opens on the page of the hotel |
| it is quick enough | the restore takes 25 minutes at most |

An entry is written on the day, by whoever did it. It holds no names of guests. The copy on staging is open to two of us and is deleted the same day. The entries stay as long as the repository; the output of each run lies beside them in `records/restore/`.

## 2027-03-01, Petr Ivanov: passed

Backup of 2027-03-01, 03:00, from the backup server, into staging with the build of 2.1.0. 09:10 to 09:50.

| | Found | |
|---|---|---|
| all bookings are there | 318,406 printed, 318,406 in the list | met |
| they can be used | a booking of 2027-02-28 of the hotel "Test" opened | met |
| it is quick enough | 21 minutes | met |

Output: `records/restore/2027-03-01.txt`. The copy was deleted at 10:05.

Not tried: the copy in the remote store. "If the Booking API is gone" has it tried twice a year, last on 2027-02-16.

Noticed: it takes a minute longer each month. At this pace we reach the 25 minutes in July. #113, Petr Ivanov, by 2027-05-03.

## Before

| Day | By | Backup of | Bookings printed, in the list | Opened | Minutes | |
|---|---|---|---|---|---|---|
| 2027-02-01 | Petr Ivanov | 02-01 | 309,870, 309,870 | yes | 20 | passed |
| 2027-01-04 | Petr Ivanov | 01-04 | 297,115, 297,115 | yes | 19 | passed |
| 2026-12-07 | Petr Ivanov | 12-07 | 288,502, **288,340** | yes | 18 | **not passed** |
| 2026-12-07, again | Petr Ivanov | 12-07 | 288,340, 288,340 | yes | 18 | passed |

First run of 2026-12-07: staging had not been emptied before, so 162 bookings of a test were counted too. Since then it is emptied first.

*Corrected on 2027-02-02 by Petr Ivanov: the entry of 2027-02-01 said 21 minutes. The output says 20.*
````

````markdown
**Followed to the end: help page "Book for a group"**, commit `5e07b2d`, on staging with the build of 2.1.0.
Olga Smirnova, who did not write it, 2027-02-24, 14:00 to 14:25. Asked for by the quality plan, version 3: "a page of the guide is done when someone who did not write it has followed it to the end".

- [x] Every step can be done as it is written: steps 1 to 3 and 5 to 7
- [ ] **not step 4**: the page says "last night", the form asks for the day of departure since #96
- [x] The pictures show what the screen shows

What came of it: the group booking 20417 on staging, made by these steps.

Not looked at: the German page, which is not written yet.

**Not passed.** Elena Volkova corrects step 4. I follow the page again before the merge, and write it below.
````

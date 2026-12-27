# Typical quality record

Follow the form of the example below, and replace the content with that of the check at hand.

````markdown
# The backup of the Booking API, restored on staging

Asked for by the quality plan on the first Monday of each month; done by the section "Regular work" of the runbook. A run passes when

- as many bookings are restored as `backup list booking-production` names,
- a booking of the day before opens on the page of the hotel "Test",
- the restore takes 25 minutes at most.

| Run | Backup of | Restored, in the list | Opened | Took | |
|---|---|---|---|---|---|
| 1 March 2027, Petr Ivanov | 1 March, 03:00 | 318,406 of 318,406 | no. 318377 | 21 min | passed |
| 1 February 2027, Petr Ivanov | 1 February, 03:00 | 309,870 of 309,870 | no. 309842 | 20 min | passed |
| 4 January 2027, Petr Ivanov | 4 January, 03:00 | 297,115 of 297,115 | no. 297090 | 19 min | passed |
| 7 December 2026, second, Petr Ivanov | 7 December, 03:00 | 288,340 of 288,340 | no. 288316 | 18 min | passed |
| 7 December 2026, first, Petr Ivanov | 7 December, 03:00 | **288,502 of 288,340** | no. 288316 | 18 min | **not passed** |

The output of each run lies in `records/restore/`, by its day and number.

- 7 December: 162 bookings of a test still stood on staging and were counted too. Before the second run staging was emptied; the runbook now has each copy deleted the same day.
- The restore takes a minute longer each month, and at this pace misses in August. Petr Ivanov makes it faster by 5 July (#113).

Only the copy on the backup server is tried here, not the one in the remote store.

---

# Help page "Book for a group", followed to the end

Commit `5e07b2d`, on staging with the build of 2.2.0, by Olga Smirnova, who did not write the page, on 24 May 2027. The quality plan asks for it before a page goes out.

**Not passed:** step 4 cannot be done as written. Elena Volkova corrects it by 26 May; then the whole page is followed again.

| Passes when | Found | |
|---|---|---|
| each step can be done as written | 6 of 7; step 4 says "last night", and the form asks for the day of departure (`step-4.png`) | not met |
| each picture shows what the screen shows | 5 of 5, held side by side (`pictures.png`) | met |

Not checked: the page on a telephone, where the form looks different.
````

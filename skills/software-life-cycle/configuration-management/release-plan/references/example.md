# Typical release plan

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# Booking API 1.5.0

From 16 December 2026, 11:00, guests can move a booking without cancelling it. The service stays available. Olga Smirnova decides that morning whether it goes out.

Version 3 of the plan, approved by her on 14 December.

## Contents

- A guest moves a booking to another day at the price it had (#71, #74).
- A slot is free again when its payment times out (#79).
- The calendar integration receives the field `movedFrom` with each booking, as agreed with its team.
- Not in it: the export for hotels (#88). Its tests are not ready; it comes with 1.6.0.
- Known fault: a booking moved across a change of the clock shows the old hour in the calendar file (#83). The site shows the right one.

## Steps

| When | What | Who | Done when |
|---|---|---|---|
| 15 December, 09:00 | test the candidate on staging by test procedure TP-3 | Elena Volkova | TP-3 has passed, its result attached |
| 14:00 | show support the new screen | Elena Volkova | support has moved a booking itself |
| by 17:00 | add the moving of a booking to the guide for guests and to the runbook | Petr Ivanov | both are merged |
| 16 December, 10:00 | yes or no. Yes if the three steps above are done with this build and no open defect loses or doubles a booking | Olga Smirnova | the tested build carries the tag `v1.5.0` |
| 10:45 | back the database up to the backup server | Petr Ivanov | the backup has been read there |
| 11:00 | start the pipeline for production: it adds the empty column `moved_from` and replaces the first instance, then the second | Petr Ivanov | both instances report 1.5.0 |
| 11:20 | move a test booking in production, and watch the error rate until noon | Petr Ivanov | the booking stands on its new day, and the error rate stayed below the limit of the way back |
| 12:00 | last moment to restore the backup: later too many bookings would be lost | Olga Smirnova | the release is accepted or taken back |
| 12:15 | tell the guests by the news on the site | Elena Volkova | the news is up |

Petr Ivanov and Elena Volkova take over each other's steps; both did them on staging on 11 December. Without the yes of Olga Smirnova nothing goes out, and the release moves to the next day.

## Way back

Back to 1.4.2 when the error rate stays above 1 % for 5 minutes, or a booking is lost or doubled. Olga Smirnova decides within 10 minutes; after that, whoever runs the steps.

The pipeline deploys `v1.4.2` again in 5 minutes. Nothing is lost. Tried on staging on 11 December, on the 15th with this build.

Only if data are damaged is the backup restored, by the runbook, in 20 minutes. The bookings made since it was taken are lost.
````

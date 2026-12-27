# Typical incident report

Follow the form of the example below, and replace the content with that of the incident at hand.

````markdown
# No guest could book on 27 January 2027, 14:02 to 14:41

#103. Production, Booking API 1.5.1, the database. Over. Issued on 29 January, with an action open.

For 39 minutes no guest could book at any of our 24 hotels, and no booking could be changed. By the log of the gateway 37 attempts at 9 hotels failed; guests who gave up before that are not in it. No booking is lost. The agreement is kept so far: it allows failures of 0.5 % of a month, and January stands at 0.09 %.

## Course

Berlin time, from the log of the gateway, the alarms and the channel `#booking`.

| Time | |
|---|---|
| 14:02 | the first booking fails with `no space left on device` |
| 14:07 | the alarm for failed bookings calls Petr Ivanov, on call |
| 14:09 | a hotel calls support |
| 14:15 | both instances restarted, as the message was taken for one of theirs; no better |
| 14:24 | the disk of the database is found full |
| 14:30 | support tells all hotels to take bookings by phone, and that they hear again by 15:00 |
| 14:38 | dumps older than 7 days deleted, after a look that the backup server has them |
| 14:41 | a test booking goes through, and no request fails any more |
| 14:50 | support tells all hotels that it is over |

## Why

The nightly job copies a dump to the backup server and deletes the local one. When that server got a new address on 29 December, only the first half of the script was changed: the job copied, then stopped, as its log shows. 29 dumps filled the disk until the bookings of the day found no room.

It lasted because nothing watched the disk, and the guide for failures did not name it: finding it took 17 of the 39 minutes.

Deleting the dumps would have held for about three weeks. The first action below is the remedy.

## What changes

| Action | Who, by when | State |
|---|---|---|
| the job deletes the dumps again, and gives an alarm when it stops halfway | Petr Ivanov, 28 January | done |
| an alarm comes when the disk is 80 % full | Petr Ivanov, 29 January | done |
| the guide for failures says what to do when a disk is full | Elena Volkova, 1 February | open |
````

# Typical corrective action register

The example below is the register of a small web service, a page gone through once a month.
Follow its form: what is not finished at the top, then what is done and waits for a look, then what is closed.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# So that it does not happen again

The actions against problems of the Booking API. **C** is against something that has happened, **P** against something that may happen.
Kept by Elena Volkova. We go through it on the first Monday of each month, last on 2027-03-01, all three of us. What repairs a single case stands in its issue and not here.

**Five are not finished, and A-1 waits for a look. A-7 has not helped and has begun again. None is past its day.**

## Not finished

| | Against | Cause | What we do | Who | Entered | Due | State |
|---|---|---|---|---|---|---|---|
| **A-7** C | requests to support answered a day late, 2027-01-05 and again 2027-02-16 | whoever stands in does not know that they do | first: an absence shows in the channel. Now: the tracker gives a request to the stand-in by itself | Elena Volkova | 2027-02-03 | 2027-03-12, before 2027-02-05 | open again since 2027-03-01; the first was done on 2027-02-03 |
| A-8 C | #108, an import started twice doubles bookings, 2027-01-19 and 2027-02-03 | nothing stops the second start | a second start is refused while the first one runs | Petr Ivanov | 2027-02-03 | 2027-04-30 | under way |
| A-2 P | R-9, only Petr Ivanov knows the payments | nobody else has worked on them | Elena Volkova makes the next change there, Petr Ivanov beside them | Elena Volkova | 2027-01-22 | 2027-04-30 | open, no change has come yet |
| A-9 C | #112, four faults from fields renamed for 2.0 | the places that read a field are looked for by hand | the pipeline fails when a name is read that the interface no longer has | Petr Ivanov | 2027-03-01 | 2027-03-31 | open |
| A-10 P | #113, restoring the backup soon takes longer than the 25 minutes we count on | the database grows, and is restored in a single stream | restore in four streams, tried on staging | Petr Ivanov | 2027-03-01 | 2027-05-03 | open |

How we shall see that they help:

| | We look at | Who | When |
|---|---|---|---|
| A-7 | the requests of the next absence, 2027-03-22 to 2027-03-26 | Olga Smirnova | 2027-04-05 |
| A-8 | an import started twice on staging, then the imports of a month | Elena Volkova | a month after the release |
| A-2 | Elena Volkova finds a made-up error in the payments alone | Petr Ivanov | 2027-05-03 |
| A-9 | a field renamed on a branch; the pipeline has to fail | Elena Volkova | the day it is done |
| A-10 | the monthly trial | Petr Ivanov | 2027-05-03 |

## Done, not yet seen to help

| | Against | Cause | What we did | Who | Entered | Due | Done | We look at |
|---|---|---|---|---|---|---|---|---|
| A-1 C | three packages nobody followed, evaluation of 2027-01-14 | when someone leaves, nobody asks what they followed | the list "Someone leaves" asks for it; `docs/packages.md` has names again | Olga Smirnova | 2027-01-15 | 2027-02-05, before 2027-01-22 | 2027-02-04 | the names against the lock file, Petr Ivanov, 2027-07-05 |

A-1 was moved on 2027-01-22 with the word of Olga Smirnova: the names were there on time, the list was not.

## Closed

| | Against | Cause | What we did | Who | Entered | Due | Done | It has helped |
|---|---|---|---|---|---|---|---|---|
| A-3 C | #103, no bookings for 39 minutes | the job that copies the nightly dump no longer deleted it | it deletes it again, and fails aloud if it cannot, #101 | Petr Ivanov | 2027-01-27 | 2027-01-28 | 2027-01-28 | no dump older than 7 days on the disk, Elena Volkova, 2027-03-01 |
| A-4 C | #103 | nothing watched the disk | an alarm at 80 %, #102 | Petr Ivanov | 2027-01-27 | 2027-01-29 | 2027-01-29 | the disk of staging filled on purpose; the alarm came after 2 minutes, Elena Volkova, 2027-02-01 |
| A-5 C | #103, 17 minutes to find the full disk | the runbook had no step for it | the section "The disk fills up" | Elena Volkova | 2027-01-29 | 2027-02-01 | 2027-02-01 | Olga Smirnova found and cleared the full disk of staging by it in 6 minutes, 2027-02-01 |
| A-6 P | other jobs that still name the old address of the backup server | an address stands in many scripts | each job run once and seen to its end; the address now stands in a single place | Petr Ivanov | 2027-01-29 | 2027-02-05 | 2027-02-03 | no script names an address, by a search, Elena Volkova, 2027-03-01 |

Dropped: none.
````

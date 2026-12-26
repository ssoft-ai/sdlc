# Typical problem status report

The first example below is the monthly report of a small web service, kept as a page.
Follow its form: what the reader has to know and to decide at the top, then the numbers, then the problems that are open, then what they show together.
The second is an answer to a question.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Problems of the Booking API in February 2027

As of Monday, 2027-03-01, 09:00; the time from 2027-02-01, 09:00. Versions 1.5 and 2.0.
Issued by Elena Volkova on 2027-03-01 to Olga Smirnova and Petr Ivanov. For us only: the hotels get "Booking API in February 2027".

**Fewer than a month ago: 8 are open, 9 were. None keeps a hotel from its work today. But #83 has to be settled before the clock changes on 28 March, or arrivals show the wrong hour.**

**Olga Smirnova, please decide today:** does the correction of #83 go into 2.1.0, which comes out tomorrow, or into 2.2.0?

## The numbers

| Severity | Open on 02-01 | Reported | Resolved | Closed otherwise | Open on 03-01 |
|---|---|---|---|---|---|
| critical | 0 | 0 | 0 | 0 | 0 |
| high | 2 | 3 | 4 | 0 | 1 |
| medium | 4 | 6 | 5 | 1 | 4 |
| low | 3 | 3 | 2 | 1 | 3 |
| **together** | **9** | **12** | **11** | **2** | **8** |

Counted by the severity a problem has now. #108 was critical for an afternoon on 2027-02-03, until the doubled bookings were sorted out; Olga Smirnova has set it to medium, since only we start an import.

We resolved 11, and 8 are open: less than a month of work. About as many came in, 12. So the pile does not grow, and it does not shrink by much either.

Closed otherwise: a duplicate of #108, and #92, which Olga Smirnova has decided to leave: the page for printing cuts long names.

2 of the 12 came from hotels, both about 2.0. The others we found ourselves, 3 of them in the trial of the group booking.

## Open

| | Severity | What it does | State | Who | Expected |
|---|---|---|---|---|---|
| #110 | high | a guest whose booking the desk moves gets no mail | corrected, on staging | Petr Ivanov | 2.1.0, 2027-03-02 |
| **#83** | medium | a booking moved across a change of the clock shows the old hour in the calendar file | cause known, **not begun** | nobody until today | see "Decided" |
| #108 | medium | an import of a calendar started twice doubles bookings | under way | Petr Ivanov | 2027-04-30 |
| #98 | medium | two who share a room are hard to enter in the group booking | cause known | Elena Volkova | 2027-03-31 |
| #111 | medium | the search forgets the dates when a guest goes back | cause sought | Petr Ivanov | not known yet |
| #97 | low | taking a room off a group booking is hard to find | sorted | Elena Volkova | when the page is worked on |
| #105 | low | the help pages show pictures of 1.5 | sorted | Elena Volkova | 2027-03-31 |
| #109 | low | a double space in the subject of a mail | sorted | - | when the place is worked on |

Meanwhile: #108, do not start an import again, look at `/admin/imports` first. #83, open the booking on the site, which shows the right hour. #110, the desk tells the guest. #111, enter the dates again. #98, the choice stands behind "More".

## Past their time

- **#83** was reported on 2026-12-09. A medium one gets its remedy within a quarter, so by 2027-03-09. Nobody took it, since the change to 2.0 was thought to settle it. It did for the pages, not for the file.
- One of the four high ones resolved took 17 days in place of 14. It waited for the release of 2.0.0.

## How it goes

| | November | December | January | February |
|---|---|---|---|---|
| Reported | 11 | 8 | 15 | 12 |
| Resolved or closed otherwise | 10 | 10 | 12 | 13 |
| Open at the end | 8 | 6 | 9 | 8 |

The rise of January came with 1.5.1 and the full disk. Beyond that the months differ by too little to say anything.

Of the 13 closed in February, 4 had the same cause: a field was renamed for 2.0, and a place that reads it was forgotten. "How we handle problems" asks for an issue of its own from the third on: it is #112.

## How we counted

The tracker, search "problems-month": every issue of the form "Problem", vulnerabilities included as a number only. Wishes and requests to support are not in it. All reports are sorted.
A month here goes from its first Monday to the next.

## Decided

2027-03-01, Olga Smirnova: 2.1.0 is not held up. Petr Ivanov takes #83 into 2.2.0. Until then a help page says where the right hour stands; Elena Volkova writes it by 2027-03-12.
````

````markdown
> Can we release on Thursday? How bad are the open bugs?

As of today, 10:30: 6 are open for this release, none critical, and none loses data. One is worth a thought: #52, the export stops without a word at 1,000 rows. There is no way around it, and nobody has it yet. The other five have one, or concern the looks.

There were 9 a week ago; 4 were resolved, 1 came in. Counted by the milestone 3.1. I left out 3 new reports nobody has looked at.
````

# Typical installation plan

Follow the form of the example below, and replace the content with that of the installation at hand.

````markdown
# The Booking API replaces the old booking program at the hotel "Seeblick"

Version 2, approved by Maria Lungu, manager of the hotel, on 14 January 2027.

On Tuesday, 19 January, nobody can book from 05:00 to 06:00; the desk writes on paper, and then works with the new pages. Help: Petr Ivanov, in the hotel until 21:00, 555-0117.

## What is installed

The Booking API 1.5.1 with PostgreSQL 16 on the hotel's server, by the installation guide in the release. The settings are in `booking.env`.

## Steps

| When | What | Who | Done when |
|---|---|---|---|
| 11 January | install it beside the old program | Petr Ivanov | done |
| 12 January | rehearse the 19th and the way back with a copy of the data | Petr Ivanov | done; the takeover took 11 minutes |
| 14 January | ask the partners to send nothing in that hour of the 19th | Elena Volkova | each has answered |
| 15 January | restore a backup on another computer | Elena Volkova | all its bookings are there |
| 18 January | show the four receptionists the new pages | Elena Volkova | each has moved a booking |
| 19 January, 05:00 | let the site show "back at 06:00", close the old program and back it up | Petr Ivanov | the backup is on the second disk |
| 05:10 | empty the new service, take the bookings over | Petr Ivanov | bookings, guests and the sum of the prices agree |
| 05:25 | compare 20 by hand, five of them paid in part | Elena Volkova | all 20 agree |
| 05:40 | **go or no-go** | Maria Lungu | all rows above are done |
| 05:45 | point the site to the new service | Petr Ivanov | a trial booking from a phone stands in it, and is deleted |
| 06:00 | enter what is on paper | the desk | each sheet is ticked |
| 20:00 | accept it, or go back | Maria Lungu | the arrivals and departures were right |
| 31 March | export the old bookings, open the export, remove the old program | Petr Ivanov | the program is gone |

If one of the three is missing, or it is a no, the day moves to the 26th.

## Data

Bookings that end on 19 January or later are taken over. The others stay in the old program, then in the export. The copy of the 15th is deleted that day.

## Way back

A booking is missing, or a guest cannot be checked in: Maria Lungu decides.

- Until 05:45: open the old program, 2 minutes; nothing is lost.
- Until 20:00: point the site back, 5 minutes; the desk enters what was booked, changed or paid since.
- After that, a fault is corrected in the new service.
````

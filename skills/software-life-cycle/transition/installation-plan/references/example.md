# Typical installation plan

The example below is the plan by which a hotel replaces its old booking program with a small web service on its own server.
Follow its form: what happens and who decides, then what is installed, then what has to be ready, then the steps of the day with the way back.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# The Booking API replaces the old booking program at the hotel "Seeblick"

Version 2 of 2027-01-14. Approved by Maria Lungu, manager of the hotel. Carried out by Petr Ivanov, checked by Elena Volkova.
Change from version 1 of 2027-01-07: the desk writes bookings on paper from 05:00, since the rehearsal showed that the old program has to be closed for the takeover.

On Tuesday, 2027-01-19, the Booking API 1.5.1 takes over from the old program on the hotel's server.

It is a new installation, with the bookings converted from the old program.

## What is installed

| What | Version |
|---|---|
| the image of the Booking API, with its installation guide | 1.5.1 |
| Docker, on the hotel's server | 27 |
| PostgreSQL, on the same server | 16 |
| nginx, as the web server, and cosign, to check the image | 1.28; 2.4 |

Petr Ivanov fetched the image from `registry.example.com` over the hotel's line and checked its signature as the guide says.
The settings stand in `booking.env` on the server. How the service is started and stopped stands in the guide. PostgreSQL starts with the server; it is stopped after the service, by `systemctl stop postgresql`.

## Ready before

| What | Who | By |
|---|---|---|
| the service installed beside the old program by the installation guide, with a copy of the data | Petr Ivanov | done 2027-01-11 |
| the day rehearsed with that copy; taking the bookings over took 11 minutes | Petr Ivanov | done 2027-01-12 |
| a backup of the old program restored on another computer, and the bookings counted | Elena Volkova | 2027-01-15 |
| the four receptionists shown the new pages, an hour each | Elena Volkova | 2027-01-18 |

## The day, 2027-01-19

| Time | Step | Who | Done when |
|---|---|---|---|
| 05:00 | the site shows "back at 06:00", the old program is closed and backed up | Petr Ivanov | the backup is on the second disk |
| 05:10 | the test data is removed, the bookings that end today or later are taken over | Petr Ivanov | these bookings, the guests and the rooms are as many as in the old program |
| 05:25 | 20 bookings are compared by hand, five of them changed or paid in part | Elena Volkova | all 20 agree |
| 05:40 | **go or no-go** | Maria Lungu | the rows above are done |
| 05:45 | the site points to the new service, the notice is taken down | Petr Ivanov | a booking made from a phone stands in the new service |
| 20:00 | the new service is accepted, or the old program taken back | Maria Lungu | the arrivals and departures of the day stand in the new service |

Bookings that ended before today are not taken over. The old program stays readable for them.
From 05:00 to 06:00 the desk writes bookings on paper and enters them after 06:00.

## Way back

Until 05:45: open the old program again, 2 minutes. Nothing is lost.
From 05:45 to 20:00: point the site back, 5 minutes; the desk enters the bookings made since into the old program from the list the new service prints.
After 20:00 there is no way back, and a fault is corrected in the new service.
Signs: a booking is missing, or the desk cannot check a guest in. Maria Lungu decides.

## Protection

The files with the guests' data stay on the server and are deleted at 06:00. The receptionists choose their own passwords on 2027-01-18.

## Told

The receptionists: on 2027-01-14 by Maria Lungu. The partners who send bookings: by mail on 2027-01-14 and 2027-01-18.
On the day the desk calls Petr Ivanov, who is in the hotel until 20:00.

## Known problems

The calendar file shows the old hour for a booking moved across a change of the clock. The desk reads the hour on the page.

## Risks

A group arrives early on the 19th: Maria Lungu looks at the arrivals on 2027-01-18 and moves the day to the 21st if there is one.

## Afterwards

Petr Ivanov looks at the log each morning until 2027-01-26 and renews the certificate every 90 days.
The old program is removed on 2027-03-31, once its bookings are exported.
````

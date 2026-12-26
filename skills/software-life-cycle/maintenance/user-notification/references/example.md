# Typical user notification

The examples below are messages of a small web service to the hotels that use it: on the end of a version, and on a short interruption.
Follow their form: what and when in the first line, then whom it concerns and what they have to do, then the rest.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
Subject: Booking API 1.5 ends on 30 June 2027: please move to 2.0

Dear Mr Lindner,

version 1.5 of the Booking API works until **30 June 2027**. From 1 July, programs that still use it get no answer.

**Does it concern you?** Yes: your cash desk read bookings by version 1.5 yesterday. The booking pages your guests see are on 2.0 already, there is nothing to do for them.

**What to do by 30 June:** have the maker of your cash desk move it to 2.0. What changes for them is in `booking.example/changes#2.0`. Most need a day or two.

**Why:** 2.0 answers long lists in parts, and access keys take the place of passwords. We cannot keep both safe for long.

Your bookings stay as they are. Critical and serious errors in 1.5 are corrected until the end.

Questions, or not ready in time? support@booking.example, or 555-0140. We write again on 3 May to those who still use 1.5.

Elena Volkova, Booking API
````

````markdown
**No bookings on Tuesday, 9 March, 04:00 to 04:30 (UTC+2).** We update the database. Guests see "Please call the hotel" for that time; bookings already made are safe. You have nothing to do. Questions: support@booking.example
````

# Typical problem report

Follow the form of the example below, and replace the content with that of the problem at hand.

````markdown
# #231: Confirmation mail names a start an hour too early for days from 28 March on

*In the fields of the tracker:* Open; `bug`, `mail`; minor; filed by Maria Ivanova on 14 December 2026

The mail that confirms a booking gives the wrong time from the change to summer time on. Whoever goes by it stands before an occupied room. By the log, 6 such mails have gone out since 1 December. The web client shows the right time.

1. Book room R-305 for 30 March 2027, 10:00 to 11:00, time zone Europe/Berlin.
2. Open the mail "Your booking".

Expected: 10:00 to 11:00, as booked.
Actual: "30 March 2027, 09:00 to 10:00".

Reservation API 1.4.0, seen in production; on staging, 3 tries of 3. A booking for 26 March comes out right.
Supposed, not looked into: the mail counts with the time difference of the day it is sent.

---

# #214: A booking that crosses midnight is refused with `INVALID_SLOT`

*In the fields of the tracker:* Closed; `bug`, `booking-api`; major; release 1.4.1; Ivan Petrov; filed by Maria Ivanova on 10 December 2026

The night shift has not been able to book a room from 23:00 to 01:00 since release 1.4.0 of 2 December; 14 bookings were refused.
With 1.4.0, make two bookings, up to 23:59 and from 00:00; each has to be cancelled for itself, and neither may be shorter than 15 minutes.

1. Book room R-305 for 15 December, 23:00 to 01:00, time zone Europe/Berlin.

Expected: the booking is stored; requirement F-1 allows 15 to 480 minutes.
Actual: `400 INVALID_SLOT`, and nothing is stored.

Reservation API 1.4.0, seen in production; on staging, 3 tries of 3. 22:00 to 23:00 is booked.

**Cause:** `SlotValidator` works the length out from the times of day, which gives a negative one across midnight. Confirmed: for 23:30 to 00:30 it returns -1380 minutes, with the full timestamps 60.

**Fix:** the length comes from the full timestamps (#221, Ivan Petrov). No test held a slot across midnight; #221 adds some, and the review checklist now asks for them (Anna Kuznetsova).

**Outcome:** closed on 22 December. With 1.4.1 in production the step above stores the booking, and 23:00 to 07:30, 510 minutes, is still refused. Maria Ivanova was told.
````

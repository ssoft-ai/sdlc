# Typical modification request

Follow the form of the example below, and replace the content with that of the system at hand.

````markdown
# #131: The desk gives a guest another room without cancelling the booking

| | |
|---|---|
| State | Approved |
| Kind, priority | enhancement, perfective; medium |
| Asked for by | the manager of the Lindenhof, by mail, 3 May 2027 |
| Concerns | Booking API 2.1, bookings and mails to guests |

When a room cannot be used, the desk wants to put the guest into another one. Today it cancels the booking and makes a new one. The guest gets two mails, and the first says that the stay is off. That happened 23 times from January to April; 4 guests called, and one booked elsewhere. From July the house has twice as many guests.

**Done when** the desk moves a booking to a free room in one step, the guest gets a single mail that names the new room, and the number and the price stay. The manager tries it on staging.

## Options

| | Changes | Takes | Against it |
|---|---|---|---|
| 1. A booking can be given another free room (recommended) | a new call of the interface; requirement F-7, "a booking keeps its room"; the guide for hotels | 6 days (Petr Ivanov; #122, much like it, took 5) | a hotel program that keeps the room itself shows the old one until it reads the booking again |
| 2. The mails wait ten minutes, and one replaces both | the mails | 1 day (Petr Ivanov) | the number changes, and the guest's link no longer works |
| 3. It stays; the desk calls the guest first | nothing | 10 minutes of the desk each time | twice as often from July |

## Decision

Option 1, by Olga Smirnova on 12 May 2027, the hotel told the same day: only with it do number and link stay. It comes with release 2.2 on 14 June. Moving to a dearer room is a request of its own, #134.

---

# #140: Update `pdf-maker` from 4.2 to 5.0

| | |
|---|---|
| State | Open |
| Kind, priority | enhancement, adaptive; low |
| Asked for by | Elena Volkova, 17 May 2027 |
| Concerns | Booking API 2.1, the evening list of arrivals |

Version 4.2 gets no corrections after 31 December 2027. No hole known today reaches us. By its release notes 5.0 sets tables differently, and the evening list is one.

**Done when** the lists of a week come out of staging on 5.0 and a hotel can read them as before.
````

# Typical software retirement plan

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# Retiring version 1.5 of the Booking API

Approved by Olga Smirnova on 2 March 2027. The interface 1.5 on `booking.example` and `staging-15` go. Version 2.0 stays.

## Who relies on it

By the log of the gateway, December 2026 to February 2027:

| Who | Requests a day | Goes over to 2.0 | Seen to by |
|---|---|---|---|
| the calendar | 2,900 | by 30 April | Jana Kovac |
| the cash desk of the hotel Lindenhof | 310; 4,000 on the last day of a month | its maker says by 15 March when | Elena Volkova |
| an address in the hotel Rosengarten | 24, at night | not known; she calls the hotel by 8 March | Elena Volkova |

2.0 has no list of a month's bookings. Ask for each day.

## Steps

| When | What | Who | Done when | Taken back |
|---|---|---|---|---|
| 5 March | mail to all hotels: what ends when, how to go over; again on 3 May and 15 June | Elena Volkova | each hotel has answered, or was called | - |
| 8 March | no new passwords for 1.5 | Petr Ivanov | the accounts page offers keys only | at once |
| 11 May, 10:00 to 11:00 | 1.5 is off, announced on 3 May | Petr Ivanov | 1.5 answers again; each who called is in the table above | at once |
| 30 June | support ends | Olga Smirnova | the page of the versions says so | - |
| 1 July | 1.5 is switched off | Petr Ivanov | each call gets `410` with the address of the guide to 2.0 | in 5 minutes, until 2 August |
| 2 August | the log goes to the archive | Petr Ivanov | an entry of March was read there | - |
| after that | the code, the alarms and the runbook for 1.5 are taken out; the `410` stays | Petr Ivanov | a search finds only that | from `v1.5.1` |
| then | the address of `staging-15`, then the host with its data, and the passwords for 1.5 are deleted | Petr Ivanov | the host no longer answers, the vault holds none | **cannot be** |

## Only if

- Switched off on 1 July only if each in the table works with 2.0 and 1.5 had no call for a month.
- Removed on 2 August only if nobody has asked for it since.

Otherwise Olga Smirnova sets a new day.

## What becomes of the rest

| | |
|---|---|
| the bookings | stay; 2.0 uses the same ones |
| data of `staging-15`, backups too | destroyed; they are made up |
| the log of the requests | kept in `archive/booking-log` until 31 December 2027, by the agreement with the hotels; it holds addresses; only Petr Ivanov opens it, and deletes it then |
| code, image and guide | kept as `v1.5.1`, as long as the repository |
````

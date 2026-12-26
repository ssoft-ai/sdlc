# Example of an asset specification

Follow the form of the example nearest to the work.
Leave out an element whose condition does not hold.
Replace the content with that of the asset at hand.

The page beside a small shared library:

````markdown
# hoteltime 1.1

**Tells the time at a hotel and the night a moment belongs to, also after midnight and when the clock changes.**

| | |
|---|---|
| State | on the shelf since 2027-10-08, proven |
| Keeper | Petr Ivanov. Questions and faults: an issue in `shelf`, answered within two working days |
| Class, tags | code; `time`, `booking` |
| Who uses it | `users.md` in `shelf`, made anew each Monday |

## Is it for you?

Yes, when your program runs beside bookings and has to say which night a guest stays, how many nights a booking has, or what the clock in the hotel shows. It works in a service, on a device and in tests, without a network.

No:

- to find out what time it is. It takes the moment you give it; if the clock of your computer is wrong, so is the answer.
- for the opening hours of a desk or for the shifts of the staff. They do not follow the night.
- in the browser. It is written in Python; ask the Booking API there, which gives each time with its offset.

The library `zoneinfo` that comes with Python does the zones. `hoteltime` adds what a hotel means by a night.

## Using it

Put `hoteltime==1.1.0` into your lock file; our package registry has it. It needs Python 3.11 or later, tried up to 3.13, and brings `tzdata` along.

```python
from datetime import UTC, date, datetime, time

import hoteltime

moment = datetime(2027, 6, 4, 22, 40, tzinfo=UTC)

assert hoteltime.at_hotel(moment, "Europe/Berlin").isoformat() == "2027-06-05T00:40:00+02:00"
assert hoteltime.night_of(moment, "Europe/Berlin") == date(2027, 6, 4)
assert hoteltime.night_of(moment, "Europe/Berlin", ends=time(0, 30)) == date(2027, 6, 5)
```

| Call | Gives |
|---|---|
| `at_hotel(moment, zone)` | the moment as the clock in the hotel shows it, with its offset |
| `night_of(moment, zone, ends=time(12))` | the day on whose evening the night began |
| `nights(arrival, departure, zone)` | the number of nights; from 2027-03-27 14:00 to 2027-03-29 10:00 in Berlin it is 2, though only 43 hours pass |
| `moment_of(day, clock, zone)` | the moment at which the clock in the hotel shows this; of an hour that comes twice, the first |

What to keep to:

- Store moments in UTC, and ask for the time of the hotel only to show it or to find the night.
- Give a moment with its zone. One without raises `ValueError`.
- `moment_of` raises `NoSuchTime` for an hour the clock leaves out, such as 02:30 on 2027-03-28 in Berlin. Ask the person who typed it.
- A zone it does not know raises `UnknownZone`, with the name in the message.

**To set:** the zone, and with `ends` the hour at which the night ends, for a hotel that lets its guests sleep longer than 12:00. Nothing else is meant to be changed. Do not copy it to change it; ask for what you miss.

## New since 1.0

`ends`, and a message that names the unknown zone. Everything written for 1.0 works unchanged. We correct 1.1 from now on, and 1.0 no longer.

## What is known to be wrong

Nothing. When a country changes its clock by a new rule, the answers are right only with a new `tzdata`; raise it with each release of your product.

## How we know that it works

- 52 tests, `tests/`, with both changes of the clock in 2027 in six zones and with a night that ends at another hour.
- In the terminal since 2027-06-28, in the Booking API since 2027-06-30 and in the calendar since 2027-07-22. After three months in two of them with no fault open, 1.0 was proven on 2027-10-01. 1.1 keeps it, as its users have to change nothing.
- 1.1 reviewed by Lena Brandt on 2027-10-07; taken onto the shelf by Elena Volkova on 2027-10-08, by the table in "How we keep what our products share", version 1.
- Fast enough for a list: 10,000 nights in 0.1 seconds on the computer of the terminal.

## What belongs to it

The package, its tests, this page and `CHANGELOG.md`, all in `packages/hoteltime` of the repository `shelf`. What a night is, and why, says the model "Hotels, nights and arrivals". The package holds its rules 2 and 3 and the variation V-1.

Made by Petr Ivanov, taken out of the Booking API by 2027-06-04. Nothing of the Booking API is left in it.
For our products only; it does not leave the company.
````

The first lines of a template:

````markdown
> **Template: runbook.** For a service someone has to bring back at night; not for a device in a hotel, which needs a page for its staff.
> Copy this file, fill in what stands in `<...>`, and take out the sections that do not apply. Keep the order: the person on call looks for the alarm first.
> Taken from the runbook of the Booking API, where it has been in use since 2026. Version 1; template, `operation`. Taken onto the shelf by Elena Volkova on 2027-05-24, tried. It needs nothing, and no fault is known. Enter your product in `users.md`.
> Keeper: Petr Ivanov.
````

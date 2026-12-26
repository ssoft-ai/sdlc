# Typical asset specification

Follow the form of the example below, and replace the content with that of the asset at hand.

````markdown
# hoteltime 1.1

**Tells the time at a hotel, and the night a moment belongs to, also after midnight and when the clock changes.**

Accepted by Elena Volkova on 8 October 2027 for all our products. Kept by Petr Ivanov; questions and faults go into an issue in `shelf`, answered within 2 working days. Tags: `time`, `night`, `booking`.

## Is it for you?

**Raise `tzdata` with each of your releases:** when a country changes its clock, answers are wrong until you do.

Yes, if your program has to say which night a guest stays or what the clock in the hotel shows.

No:

- to learn what time it is now. It takes the moment you give it, right or wrong.
- for the shifts of the staff, though the results look right from noon on: before, `night_of` gives the day before.
- in the browser. Ask the Booking API there.

Needs Python; tried with 3.11 to 3.13. It brings `tzdata` along and needs no network.

## Using it

Put `hoteltime==1.1.0` from our registry into your lock file.

```python
from datetime import UTC, date, datetime
import hoteltime

moment = datetime(2027, 6, 4, 22, 40, tzinfo=UTC)
assert hoteltime.at_hotel(moment, "Europe/Berlin").hour == 0
assert hoteltime.night_of(moment, "Europe/Berlin") == date(2027, 6, 4)
```

| Call | Gives |
|---|---|
| `at_hotel(moment, zone)` | the moment as the clock in the hotel shows it |
| `night_of(moment, zone, ends=time(12))` | the day on whose evening the night began; `ends` is the hour at which the hotel lets it end |
| `moment_of(day, clock, zone)` | the moment at which the clock shows this; of an hour that comes twice, the first |

- A moment without its zone raises `ValueError`, an unknown zone `UnknownZone`.
- An hour the clock leaves out, such as 02:30 on 28 March 2027 in Berlin, raises `NoSuchTime`. Ask whoever typed it.

You may rely on these calls and errors until 2.0; names with `_` can change at any time. Do not copy it to change it: open an issue.

## What to count on

- 52 tests in `tests/` hold both changes of the clock in 2027, in six zones.
- 10,000 nights take 0.1 seconds on the computer of the terminal.
- 1.1 is corrected until 2.0 comes, 1.0 no longer. What was written for 1.0 works unchanged.
- The package, its tests and `CHANGELOG.md` lie in `packages/hoteltime` of `shelf`; who uses it stands in `users.md` there. It was taken out of the Booking API; nothing of that is left in it.
````

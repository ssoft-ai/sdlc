# Typical software test procedure

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
The requirements of the Booking API: a slot lasts 15 to 480 minutes (F-1); a room has no two bookings at the same moment (F-2); a slot starts an hour after the booking at the earliest (F-3). A rejection names its reason: `SLOT_LENGTH`, `SLOT_TAKEN` or `SLOT_TOO_SOON`.

`tests/test_book_slot.py`; `database` is a fixture the project has, an empty schema for each test:

```python
from datetime import UTC, datetime, timedelta

import pytest

from booking import Booking, BookingRejected, BookingService

START = datetime(2027, 1, 12, 23, 0, tzinfo=UTC)


def service_at(database, now=START - timedelta(days=1)):
    return BookingService(database, clock=lambda: now)


@pytest.mark.parametrize("minutes", [15, 480])
def test_slot_at_a_limit_of_its_length_is_booked(database, minutes):
    service = service_at(database)
    end = START + timedelta(minutes=minutes)

    service.book("R-305", START, end)

    assert service.bookings("R-305") == [Booking("R-305", START, end)]


@pytest.mark.parametrize("minutes", [14, 481])
def test_slot_beyond_a_limit_of_its_length_is_rejected(database, minutes):
    service = service_at(database)

    with pytest.raises(BookingRejected) as rejection:
        service.book("R-305", START, START + timedelta(minutes=minutes))

    assert rejection.value.code == "SLOT_LENGTH"
    assert service.bookings("R-305") == []


@pytest.mark.parametrize("offset", [-59, 59])
def test_slot_a_minute_into_another_is_rejected(database, offset):
    service = service_at(database)
    second_start = START + timedelta(minutes=offset)
    first_end = START + timedelta(minutes=60)
    service.book("R-305", START, first_end)

    with pytest.raises(BookingRejected) as rejection:
        service.book("R-305", second_start, second_start + timedelta(minutes=60))

    assert rejection.value.code == "SLOT_TAKEN"
    assert service.bookings("R-305") == [Booking("R-305", START, first_end)]


def test_slot_starting_where_another_ends_is_booked(database):
    service = service_at(database)
    first_end = START + timedelta(minutes=60)
    second_end = START + timedelta(minutes=120)
    service.book("R-305", START, first_end)

    service.book("R-305", first_end, second_end)

    assert service.bookings("R-305") == [
        Booking("R-305", START, first_end),
        Booking("R-305", first_end, second_end),
    ]


def test_slot_an_hour_after_the_booking_is_booked(database):
    service = service_at(database, now=START - timedelta(minutes=60))
    end = START + timedelta(minutes=30)

    service.book("R-305", START, end)

    assert service.bookings("R-305") == [Booking("R-305", START, end)]


def test_slot_less_than_an_hour_after_the_booking_is_rejected(database):
    service = service_at(database, now=START - timedelta(minutes=59))

    with pytest.raises(BookingRejected) as rejection:
        service.book("R-305", START, START + timedelta(minutes=30))

    assert rejection.value.code == "SLOT_TOO_SOON"
    assert service.bookings("R-305") == []
```

What the user is told: all nine pass. Each was seen failing with a small change in `booking/service.py`: a limit moved by a minute, or a minute more or less left between two slots. The file is restored.
````

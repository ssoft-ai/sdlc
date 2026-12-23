# Typical configuration status report

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# Booking API 1.5.0: what it consists of and where it runs

As of 16 December 2026, 12:30. Drawn by Petr Ivanov from the repository, the registry, the tracker and the running instances. Released the same day, approved by Olga Smirnova.

1.5.0 runs on both instances of production and on staging. Three things are not as they should be:

- **Training still runs 1.4.2.** Moving a booking cannot be shown there before its update on 18 December.
- **The guide for guests shows the pictures of 1.4.** They are exchanged on 18 December.
- **The version of the calendar in use is not known.** Its team was asked today and has not answered. On 8 December it was 3.2, which works with 1.5.0.

## Items

| | 1.4.2 | 1.5.0 | Kept at |
|---|---|---|---|
| Service | commit `a07d3f2` | commit `4be19c7`, image `sha256:9b1f64…` | tag `v1.5.0`; `booking-api` in the registry |
| Database schema | `0011_rates` | `0012_moved_from` | `db/migrations` |
| Guide for guests | 1.4 | 1.5 | `booking.example/help` |
| Runbook | as of `v1.4.2`, with "Free a stuck slot" | as of `v1.5.0`, without it | `docs/runbook.md` |

The 41 libraries are the same in both; the base image is newer and `libpq5` is new, by the lists made from the two images.

## In use

| Place | Release | Asked at |
|---|---|---|
| production, first instance | 1.5.0 | 12:20 |
| production, second instance | 1.5.0 | 12:20 |
| staging | 1.5.0 | 12:25 |
| training | 1.4.2 | 12:25 |

Each was asked by `GET /version`, which names the commit too.

## Changes

| Change | State | Alters |
|---|---|---|
| #71, #74 | released in 1.5.0 | the service |
| #79 | released in 1.5.0 | the service, the schema |
| #88 | approved on 1 December, not merged | the service |
| #83 | proposed on 9 December | the calendar file |
````

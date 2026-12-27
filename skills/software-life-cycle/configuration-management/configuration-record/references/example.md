# Typical configuration record

Follow the form of the example below, and replace the content with that of the product at hand.

````markdown
# Configuration of the room booking service

On 17 December 2026; kept by Ivan Petrov. In production: 1.4.0, tag `v1.4.0`. Next: 1.4.1.
Each change of the code stands in the history of `main`.

## Items

| Item | In 1.4.0 | Newer | Where |
|---|---|---|---|
| Reservation API | `v1.4.0` | `8c41e07` | `booking-api/` |
| Test procedure TP-3 | 3 | 4, at `8c41e07` | `tests/system/` |
| Container image | `sha256:5549b67eddb0b6e6f95b7b826d9d59880efa7b238028eb69630cf24059229aa5` | | image registry, `room-booking:1.4.0` |
| PostgreSQL, from the IT department | 16.4 | | container platform |

## Changes under way

| Change | For | Decided | Versions | How far |
|---|---|---|---|---|
| CC-18: the length of a slot comes from its full timestamps | #214 | approved by Maria Sokolova, 12 December | Reservation API `v1.4.0` to `8c41e07`, TP-3 3 to 4 | verified on 17 December in !87, not yet in `main` |
| CC-17: guests see a booking without signing in | #209 | rejected by Maria Sokolova, 9 December: others could read their names | | |

## What was done

| Day | What | Who | Held in |
|---|---|---|---|
| 1 December | 1.4.0 approved, and baselined at its tag | Maria Sokolova | product release approval record of 1.4.0 |
| 2 December | 1.4.0 delivered to the container platform | Ivan Petrov | delivery record of 1.4.0 |
| 4 December | correction: PostgreSQL is 16.4, not 16.3 as entered on 1 December; Anna Kuznetsova saw it on the server | Ivan Petrov | |

## Getting 1.4.0 again

Pull the image by its digest.
If it is gone, run the job `build-image` on the tag `v1.4.0`, where the `Dockerfile` names Java and the base image by their digests. The new image has another digest, so run TP-3, version 3, on it and enter it here.
The passwords are in the vault, under `room-booking`.
````

# Typical configuration status report

The example below is the report given with a release of a small web service.
Follow its form: what it covers and when first, then a table for each element, the versions as the tools print them.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Configuration of Booking API 1.5.0

As of 2026-12-16, 12:30. Issued by Petr Ivanov to the hotels' administrators and to support.
Drawn from the repository at `v1.5.0`, the registry, the tracker and the environments themselves.
Released on 2026-12-16 from the tag `v1.5.0`, approved by Olga Smirnova the same day.

## Items

| Item | Version | Status | Kept at |
|---|---|---|---|
| Service | 1.5.0, commit `4be19c7` | released | tag `v1.5.0`; image `booking-api:1.5.0` in the registry |
| Database schema | migration `0012_moved_from` | released | `db/migrations` at `v1.5.0` |
| Guide for guests | 1.5, pictures of 1.4 | released, a correction due 2026-12-18 | the site of the guide |
| Runbook | as of `v1.5.0` | released | `docs/runbook.md` at `v1.5.0` |
| Libraries | 41, as the lock file at `v1.5.0` lists them | released | the package registry |

## In use

| Environment | Release | Read from |
|---|---|---|
| production | 1.5.0 on both instances | `GET /version` of each instance |
| staging | 1.5.0 | `GET /version` |
| training | 1.4.2 | `GET /version`; its update is due 2026-12-18 |

## Compared with 1.4.2

| Item | 1.4.2 | 1.5.0 |
|---|---|---|
| Service | `a07d3f2` | `4be19c7`, 3 changes: #71, #74, #79 |
| Database schema | `0011_rates` | `0012_moved_from` |
| Guide for guests | 1.4 | 1.5, pictures of 1.4 |
| Runbook | with the step "Free a stuck slot" | without that step |

No item was added or removed.

## Open changes

| Change | State | Alters |
|---|---|---|
| #88, 2026-12-01 | approved, under way; planned for 1.6.0 | the service |
| #83, 2026-12-09 | proposed | the calendar file of the service |

2 changes are open.

## Not established

The version of the calendar integration in use: its team was asked on 2026-12-16 and has not answered yet. On 2026-12-08 it was 3.2.
````

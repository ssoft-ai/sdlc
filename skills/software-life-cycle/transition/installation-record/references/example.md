# Typical installation record

The example below is the record of the rollout of a release of a small web service.
Follow its form: the result first, then the times, the checks and the events.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Booking API 1.5.0 on production, 2026-12-16

**1.5.0 runs on both instances since 11:21 and works. The guide for guests still has the pictures of 1.4.**

| | |
|---|---|
| Installed | 1.5.0, tag `v1.5.0`, commit `4be19c7`, in place of 1.4.2 |
| Place | both instances of production, with Docker 27 and PostgreSQL 15 |
| Began, ended | 11:00, 12:21, UTC+2 |
| Performed by | pipeline 5138, started by Petr Ivanov on the approval of Olga Smirnova of 10:05 |

## Steps of the release plan

| Step | Result |
|---|---|
| Image from the tag | published at 10:20 |
| Backup | done at 10:45, 1.2 GB, on the backup server |
| Migration `0012_moved_from` | done at 11:02; the count of bookings is the same before and after |
| First instance | done at 11:04 |
| Second instance | done at 11:21, planned for 11:19 |
| A test booking moved | passed at 11:23 |
| Error rate watched for an hour | 0.1 %, as before |
| Acceptance | by Olga Smirnova at 12:21 |

Both instances start on the migrated database. No fault of the release was found by 12:21.

## Events

11:19: the second instance did not report ready within the 60 seconds the pipeline waits. Petr Ivanov started the step again, and it was ready after 40 seconds. Cause not known, #91.

## Left open

The guide with the pictures of 1.5, Petr Ivanov, by 2026-12-18.
````

# Typical installation record

Follow the form of the example below, and replace the content with that of the installation at hand.

````markdown
# Booking API 1.5.0 on production, 16 December 2026

Works on both instances since 11:21; a setting was changed by hand at 11:31.

It replaced 1.4.2. Both instances run Docker 27 beside a database with PostgreSQL 15. Pipeline 5138 installed the tag `v1.5.0`, started by Petr Ivanov on the approval of Olga Smirnova of 10:05.

## What happened

| Berlin time | What | Result |
|---|---|---|
| 10:45 | database saved to the backup server | read there, 1.2 GB |
| 11:00 | pipeline started; it added the column `moved_from` | the table has it since 11:02 |
| 11:04 | first instance replaced | it reports 1.5.0 |
| 11:19 | second instance not ready within the 60 seconds the pipeline waits | the pipeline stopped; the first instance served every request |
| 11:21 | step started again by Petr Ivanov | ready after 40 seconds, it reports 1.5.0; why it was slow before is not known, #91 |
| 11:23 | test booking moved from 4 to 5 January, then cancelled | it stood on 5 January; both rooms are free again |
| 11:31 | the log shows requests waiting for the database; `DB_POOL` raised by hand from 10 to 20, on one instance after the other | none waits since 11:33 |
| 12:00 | error rate looked at since 11:21 | 0.1 %, as on the day before; accepted by Olga Smirnova |
| 12:15 | news on the site | the plan had the guide for guests ready by then; its pictures still show 1.4 |

## Left open

- `DB_POOL=20` has to go into the settings in the repository; the next installation sets it back to 10 otherwise. Petr Ivanov, by 18 December.
- The pipeline should wait 120 seconds until #91 is solved. Petr Ivanov, before the next installation.
- Pictures of 1.5 in the guide. Elena Volkova, by 18 December.
````

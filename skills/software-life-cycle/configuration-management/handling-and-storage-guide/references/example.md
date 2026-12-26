# Typical handling and storage guide

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# Where the things of the Booking API are, and how to get them back

In force since 22 February 2027. Not kept: what lies on staging or on our own computers. A copy of this page is `files/runbooks/storage.md`, on another server than the service.

## What is where

| | Master | Copy | Kept | Who gets in |
|---|---|---|---|---|
| code, documents | `git.example.com/booking/api`, changed only by a merge request | the backup server in North, at 02:00 | each copy 30 nights | the team |
| release images | `registry.example.com/booking-api`, where only the pipeline writes | none; one built anew from the tag has no signature, and goes to no hotel | 2 years, longer while a hotel uses it | the team |
| bookings | the database `booking` | the backup server and a store in another town, both at 03:00 | each copy 30 days | Petr Ivanov, Elena Volkova; only the platform team can delete a copy |
| the key that signs our images | the secret store of the pipeline | a stick in a sealed envelope in the safe | as long as an image signed with it | two of Jonas Weber, Olga Smirnova and Petr Ivanov together |

## Getting it back

| What | How | Right when | Takes | Last tried |
|---|---|---|---|---|
| code, documents | `git clone --mirror backup.example.com:booking-api/<night>.git`, which `#platform` puts back | `git tag` shows the newest release of that night, `git fsck` no error | an hour | 15 February |
| bookings | "Restoring the bookings" in the runbook, which first saves what is there; the backup server is down: with `--store remote`. **What was booked since the copy is lost: Olga Smirnova, 555-0111, decides** | the count is that of the copy in `backup list booking-production` | 30 minutes | 1 February |
| the signing key | open the envelope | an image signed with it is verified | until the next working day | 22 February |

## With care

- A copy of the bookings fetched for a trial goes to staging only, and is deleted there the same day.
- The seal of the envelope is broken: treat the key as stolen, and call Olga Smirnova.

## Regular work

| When | Who | What | If something is wrong |
|---|---|---|---|
| `booking-backup`, `booking-remote` or `code-backup` rings: a copy is missing at 03:30 | the person on call | starts the copy again | calls Petr Ivanov, 555-0117 |
| first Monday of the month | Petr Ivanov | gets the bookings back from the backup server, on staging, and enters the day above | opens an issue |
| February and August | Petr Ivanov | gets the code back, looks at the seal, and enters the day above | `#platform`; for the seal, as above |
| a month before an image goes | Elena Volkova | asks whether a hotel still uses it | it stays |
````

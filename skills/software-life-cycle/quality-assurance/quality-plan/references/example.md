# Typical quality plan

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# How we assure the quality of the Booking API

Version 3, in force since 9 November 2026. Olga Smirnova answers for it.

## What we aim at

| Goal | Reached when | When it slips |
|---|---|---|
| No booking is lost or doubled | production shows no such case in a quarter | Olga Smirnova lets nothing but the correction out |
| The hotels can rely on the service | it is down for at most 3 hours and 36 minutes a month, as agreed with them | after 2 hours she lets nothing but corrections out until the cause is known |
| An upgrade without a new first number breaks no program of a hotel | no hotel reports it | Petr Ivanov takes the release back the same day |

## What is checked

| When | What has to hold | Checked by | Record |
|---|---|---|---|
| at each push | the tests pass, the coding standard is kept, and no answer a program reads has changed, unless the first number is new | the pipeline | its run |
| before a merge | each requirement of the issue is met, and has a test that fails without the change; the guide says what is new | Petr Ivanov; for his own changes and when he is away, Elena Volkova; for hers then, Olga Smirnova | the merge request |
| before a release | the release criteria are met, and the way back has worked on staging | Olga Smirnova; when she is away, Elena Volkova | the issue of the release |
| each night | no package has a known vulnerability; a payment goes through on the provider's test server; the service was down for less than 2 hours this month | the pipeline, which tells Olga Smirnova | its run |
| first Monday of a month | the backup restores on staging, with every booking | Petr Ivanov | the runbook |
| the same day | the goals are reached | Olga Smirnova | the runbook |

The nightly payment stops no merge, as that server fails now and then. Petr Ivanov replaces it by 31 March 2027; until then whoever checks a change to payments makes one by hand.

## Letting through

A change goes in, and a release out, only with the word of whoever checks it.

Where guests cannot book, Olga Smirnova or Elena Volkova may let a correction out with checks left open. The reason goes into its issue; the checks are made up the next working day.

## What is found

It goes the way of "How we handle problems". Whoever closes a problem proposes what on this page would have stopped it. Runs are kept for a year, all else as long as the repository.
````

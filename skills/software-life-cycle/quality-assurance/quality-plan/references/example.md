# Typical quality plan

The example below is the plan of a small web service, kept as a page beside the rules for contributors.
Follow its form: what the project aims at, then what is checked, when and by whom, then what happens where a check does not pass.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# How we assure the quality of the Booking API

Version 3, 2026-11-09. In force by the decision of Olga Smirnova, maintainer.
Change from version 2: the restore of the backup is tried each month, after #61.

## What we aim at

| Goal | Reached when |
|---|---|
| No booking is lost or doubled | no such problem is reported from production in a quarter |
| The hotels can rely on the service | it answers 99.5 % of the requests in a month |
| A client does not break by an upgrade | no release but one with a new first number changes an answer a client uses |

The second goal comes from the agreement with the hotels.
Where a month ends below 99.7 %, Olga Smirnova stops releases until the cause is known, so that the next month does not miss the goal. We compare each month with the months before.

## What is good enough

- Work on an issue begins when it can be told of each of its requirements whether it is met.
- A change is done when these requirements are met, each has a test that can fail, and the guide says what is new for the hotels.
- A page of the guide is done when someone who did not write it has followed it to the end.

## What is checked

| What | Against | When | By | Record |
|---|---|---|---|---|
| each change | the coding standard, the tests | at each push | the pipeline | its run |
| each change | the requirements of its issue, the design | before the merge | someone who did not write it | the merge request |
| the answers of the API | the answers recorded for the last release | at each push | the pipeline | its run |
| a release | its release criteria | before the rollout | Olga Smirnova | the approval in the issue of the release |
| the backup | restored on staging, the bookings counted | the first Monday of a month | Petr Ivanov | an entry in the runbook |
| the service in production | the first two goals | the first Monday of a month | Olga Smirnova | an entry in the runbook |
| a page of the guide | followed to its end | before the merge | someone who did not write it | the merge request |
| the packages we use | known vulnerabilities | each night | the pipeline | a confidential issue for each |

## What may not pass

- A change is merged when the pipeline has passed and the reviewer has approved it.
- A release is rolled out when its criteria are met.

Olga Smirnova answers for what this page asks. Whoever reviews or checks may hold back a change or a release until it is corrected.

An urgent change goes the way the configuration management plan sets.
Olga Smirnova may let a change or a release through without this. She writes the reason into the merge request or the issue of the release, and an issue holds what is made up for later.

## What we do not check

How the site looks in old browsers. Fewer than 1 in 200 guests use them.

## Records and problems

The pipeline keeps each run by itself; everyone else writes the record on the day of the check.
The runs are kept for a year, everything else as long as the repository.
A problem found goes the way of the page "How we handle problems". Where our way of working let it through, whoever closes it proposes the change of this page or of the rules for contributors.

## To become better

By 2027-03-31 the tests of the payment run without the provider's test server, which failed 14 times in October. Measured by the runs repeated for that reason.
````

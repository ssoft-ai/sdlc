# Typical software retirement plan

The example below is the plan of a small web service for ending a version of its interface.
Follow its form: what ends and when, who still uses it, then the steps up to the one that cannot be undone, then what stays.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Retiring version 1.5 of the Booking API

Version 2, 2027-03-01. Approved by Olga Smirnova on 2027-03-02. Change from version 1: the cash desk of the hotel Lindenhof was found in the log.

The interface 1.5 on the shared service and `staging-15` go. Version 2.0, the bookings and the booking pages stay. Hotels on their own server decide themselves when to upgrade; they get no corrections after 2027-06-30.

## Who uses it

By the log of the gateway, February 2027:

| Who | Requests a day | Goes to 2.0 |
|---|---|---|
| the calendar | 2,900 | its team, by 2027-04-30 |
| the cash desk of the hotel Lindenhof | 310 | its maker, asked on 2027-03-01 |
| an address in the network of the hotel Rosengarten | 24, at night | not known; Elena Volkova calls the hotel by 2027-03-08 |

## Dates

| Date | |
|---|---|
| 2027-03-05 | the notification to all hotels; again on 2027-05-03 and 2027-06-15 to those who still use 1.5 |
| 2027-05-11, 10:00 to 11:00 | 1.5 is switched off for an hour, to find who has not answered; by day, when they notice it at once, and told a week before |
| 2027-06-30 | the support ends |
| 2027-07-01 | 1.5 is switched off |
| 2027-08-02 | 1.5 is removed |

## Steps

| Step | Who | Done when | Can be undone |
|---|---|---|---|
| no new logins with a password, 2027-03-05 | Petr Ivanov | the page of the accounts offers access keys only | yes |
| switched off for an hour, 2027-05-11 | Petr Ivanov | 1.5 answers again, and each who called is under "Who uses it" | yes |
| switched off at the gateway, 2027-07-01 | Petr Ivanov | `GET /v1.5/health` answers `410` | yes, in 5 minutes, until 2027-08-02 |
| the log kept, 2027-08-02 | Petr Ivanov | an entry of March was read back from the archive | - |
| the code, `staging-15` and its data removed | Petr Ivanov | the pipeline passes without them | the code from `v1.5.1`; **the data of `staging-15` not**, it is made up |
| the logins with a password deleted, in the vault too | Petr Ivanov | `booking login list` is empty | **no** |
| the page of the supported versions, the guide and the runbook | Elena Volkova | they no longer name 1.5 | yes |

**1.5 is switched off only when no one has used it for a week.** Otherwise Olga Smirnova decides.
On the first Monday of each month Petr Ivanov tells her which steps are done.

## What is kept

The tag `v1.5.1`, its image and its guide, as long as the repository. The log of the requests until 2027-12-31, as the agreement with the hotels has it, in `archive/booking-log`. It holds the addresses of those who called, so only Petr Ivanov can open it, and does so on request.

Afterwards no one answers questions on 1.5. It saves 18 EUR a month and the correction of errors twice.
````

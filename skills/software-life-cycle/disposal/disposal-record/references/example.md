# Typical disposal record

The example below is the record of the retirement of an old version of the interface of a small web service, a page beside its plan.
Follow its form: the result first, then what became of each thing and what shows it, then what is left and until when.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Version 1.5 of the Booking API: what is gone, and what is left

Kept by Petr Ivanov. Complete since 2027-08-03; what is left is followed below.
Asked for in #90, decided by Olga Smirnova on 2027-01-08. Carried out by "Retiring version 1.5 of the Booking API", version 2.

**1.5 is gone from the shared service. Left are the log of its requests, until the end of the year, and its code.** Olga Smirnova accepted it on 2027-08-04.

## What was done

| Day | What | By | Shown by |
|---|---|---|---|
| 2027-03-05 | no new logins with a password | Petr Ivanov | the page of the accounts offers access keys only |
| 2027-05-11 | switched off from 10:00 to 11:00 | Petr Ivanov | the desk of the hotel Lindenhof called at 10:12, whose cash desk had not moved yet; nobody else |
| 2027-07-01, 09:00 | switched off at the gateway. The last request had come on 2027-06-17 | Petr Ivanov | `GET /v1.5/health` answers `410`; nobody had to be asked |
| 2027-08-02 | the log moved to `archive/booking-log` | Petr Ivanov | an entry of 2027-03-14 read back; 1,912,406 lines, as many as before |
| 2027-08-02 | the instance of 1.5.1 and the way to it at the gateway removed | Petr Ivanov | `platform status booking` shows 2.2 only |
| 2027-08-02 | the code of 1.5 taken out of `main`, !398 | Petr Ivanov, reviewed by Nora Lindqvist | pipeline 7204 has passed |
| 2027-08-02 | `staging-15` and its database deleted; no copy, its guests were made up | Petr Ivanov | the platform no longer lists it, nor among what we are billed for |
| 2027-08-02 | 31 logins with a password deleted, in the service and in the vault | Petr Ivanov | `booking login list` is empty; the vault has nothing under `booking/login` |
| 2027-08-02 | the page of the supported versions, the guide and the runbook | Elena Volkova | a search for "1.5" finds the notes of the releases only |

## Otherwise than planned

- **The emergency plan still started 1.5.1.** "If the Booking API is gone" had it in step 4. Not in our plan; found by Elena Volkova on 2027-07-30. Corrected on 2027-08-02, the printed copies exchanged on 2027-08-03.

## Nothing harmful left

Tried on 2027-08-03 by Nora Lindqvist, from a telephone outside our network: `POST /login` with an old login answers `404`, and so do the addresses of 1.5 that stand in its guide. No port is open that was not before. The alarms of 1.5 are gone, those of 2.2 still ring.
The logins are also in the backups of the database until 2027-09-01, when the last one from before 2027-08-02 is deleted. Nobody can sign in with them, as nothing asks for them any more.

## What is left

| What | Where | Who reaches it | Why, and until when | Then |
|---|---|---|---|---|
| the log of the requests, with addresses of those who called | `archive/booking-log` | Petr Ivanov, on request | the agreement with the hotels, 2027-12-31 | Petr Ivanov deletes it on 2028-01-03 |
| the tag `v1.5.1`, its guide | the repository | the team | as long as the repository | - |
| the image `booking-api:1.5.1` | the registry | the hotels | as long as the repository: hotels on their own server may still run it | - |

## For later

- The hour in May showed that we knew everyone who was left.
- The cash desk of the Lindenhof moved on 2027-06-17, 15 weeks after its maker was asked. The change took two days; the rest was waiting for an order.
- The list program of the Rosengarten, which nobody read, called until 2027-04-12, when the firm that looks after the computer came. For such a program ask for the firm at once.
- It took Petr Ivanov 4 days and Elena Volkova 3; the request had said 3 and 2.
- For the next version: put the emergency plan on the list of places that know of a version.

*2027-09-02, Petr Ivanov: `backup list booking --from remote` begins with 2027-08-03. No backup holds a login any more.*
````

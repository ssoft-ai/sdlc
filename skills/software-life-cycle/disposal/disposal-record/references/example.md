# Typical disposal record

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# Version 1.5 of the Booking API is gone from the shared service

Complete since 3 August 2027; kept by Petr Ivanov.
Decided by Olga Smirnova on 8 January 2027 (#93), and carried out by "Retiring version 1.5 of the Booking API", version 2.
Still there: the log of its requests and, in backups, the old logins.

## What was done

By Petr Ivanov, where nobody else is named.

| 2027 | What | Shown by |
|---|---|---|
| 1 July | switched off at the gateway | `GET /v1.5/health` answers `410` from outside |
| 2 August | log of the requests moved to `archive/booking-log` | 1,912,406 lines, as many as before; an entry of 14 March read back |
| 2 August | the instance of 1.5.1 deleted | the platform, asked as its administrator, lists 2.2 only |
| 2 August | the address of `staging-15`, then its instance and database deleted; its guests were made up | the address leads nowhere; the platform no longer bills for it |
| 2 August | 31 logins with a password withdrawn in the service, then deleted in the vault | `booking login list` is empty, and so is `booking/login` in the vault |
| 2 August | code of 1.5 taken out of `main`, !398 | a search for `v1.5` in `main` finds nothing |
| 3 August | the guide and the runbook of 1.5 taken off the site, by Elena Volkova | a search for "1.5" finds only the notes of the releases |

## Otherwise than planned

The emergency plan would still have started 1.5.1 in its step 4, which the plan had not seen. Elena Volkova corrected it on 2 August and exchanged the printed copies the day after.

## Nothing harmful left

Nora Lindqvist tried it on 3 August, over a telephone network: `POST /login` with an old login answers `404`, and so does each address in the guide of 1.5. The alarms of 1.5 are gone; a test alarm of 2.2 arrived.

## What is left

| What | Where, who reaches it | Why, until when |
|---|---|---|
| log of the requests, with the addresses of the callers | `archive/booking-log`; Petr Ivanov | the agreement with the hotels asks for it until 31 December 2027; he deletes it on 3 January 2028 |
| the old logins | backups of the database; Petr Ivanov | the last one goes by itself on 1 September 2027; whoever restores one before that deletes them again |
| tag `v1.5.1` and image `booking-api:1.5.1` | repository and registry; the team and the hotels | hotels with a server of their own may still run it; they stay as long as the repository |

*2 September 2027, Petr Ivanov: the oldest backup is of 3 August. No login is left.*
````

# Typical information management plan

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
## Documentation of the Booking API

Holds from 23 November 2026. Olga Smirnova decides on changes of this page.

| | Tells | Where | Kept true by |
|---|---|---|---|
| README | a newcomer what the service is and how to start it | `README.md` | whoever changes what it says |
| Interface | hotels and the calendar team what each request takes and gives | `booking.example/api`, made from the comments in the code | whoever changes a request; Elena Volkova then writes to the hotels |
| Help pages | the front desks how to work with bookings | `booking.example/help`, from `site/help/`, in English and German | Elena Volkova |
| Runbook | whoever is on call what to do when something fails | `docs/runbook.md`; each merge renews `files/runbooks/booking.md`, for when the repository cannot be reached | Petr Ivanov |
| Changelog | hotels what changed for them | `booking.example/changes`, from `CHANGELOG.md` | whoever makes the change |
| Decisions | us why it is as it is | `docs/decisions/`, by the template there | whoever decides; a new one replaces an old one |
| Mail with the hotels | us what was asked and promised | the mailbox of support | Elena Volkova; it stays as it was |

### What holds for all

- Where two differ, the interface counts for what a request does, and the newest decision for why.
- Pages are written in Markdown, in English.
- A page changes in the same merge request as the code, and is reviewed with it.
- No password, no key and no name of a guest stands in the repository, not in an example either.
- The platform team backs up the repository and the mailbox each night.

### Upkeep

Before each new main version Elena Volkova asks of every page whether it still holds and whether anybody reads it. What is wrong is corrected before the release. Olga Smirnova decides which page goes.

Elena Volkova deletes mail three years after the contract with the hotel ends; all else stays as long as the repository.

### The printed guide for the hotels goes

| Part | Its content | Who, by when |
|---|---|---|
| "At the front desk" | moves into the help pages | Elena Volkova, 4 December |
| "Programs of your own" | moves into the comments of the requests | Petr Ivanov, 4 December |
| "Prices" | is dropped: the contracts hold them | Elena Volkova, 11 December |
````

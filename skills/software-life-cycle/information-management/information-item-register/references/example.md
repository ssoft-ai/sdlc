# Typical information item register

The example below is the register of a small web service, a page beside its documents.
Follow its form: what needs someone's hand at the top, then the items with their state, then the copies that do not change by themselves, then what was taken out.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Our pages, and how they stand

The rules and plans of the Booking API, and the copies of them outside the repository. Kept by Elena Volkova; as of 2027-03-01.
Not in here: the decisions and the issues, which carry their own state, and the code. Which pages we have and who looks after them says "Documentation" in the rules for contributors.
The table "In force" is made each night by `docs-list` from the first lines of the pages. The rest is written by hand.

**The runbook is in doubt: it still describes 1.5 as if there were nothing else.** Petr Ivanov corrects it by 2027-03-12.
**"Retiring version 1.5", version 2, waits for Olga Smirnova.** Version 1 counts until then.

## In force

| Page | Version, since | New in it | Kept true by | Looked at | Again | State |
|---|---|---|---|---|---|---|
| How we work on the Booking API | 4, 2027-02-08 | the stages and what has to hold before each | Olga Smirnova | 2027-02-08 | 2028-02 | in force |
| Review of a change | 3, 2027-02-22 | a first answer the same working day | Petr Ivanov | 2027-02-22 | 2028-02 | in force |
| How we handle problems | 2, 2026-10-26 | severity by the effect | Elena Volkova | 2027-02-03 | 2028-02 | in force |
| How we assure the quality | 3, 2026-11-09 | the backup tried each month | Olga Smirnova | 2027-02-03 | 2028-02 | in force |
| Configuration management | 2026-11-02 | - | Petr Ivanov | 2027-02-03 | 2028-02 | in force |
| How we handle risks | 2, 2026-12-07 | a way back for rare, great harm | Olga Smirnova | 2027-02-03 | 2028-02 | in force |
| What we measure | 3, 2027-01-11 | lines of code gone | Elena Volkova | 2027-02-03 | 2028-02 | in force |
| How we protect the data | 2, 2027-02-24 | hotels sign in with keys only | Olga Smirnova | 2027-02-24 | 2028-02 | in force |
| How we answer the hotels | 4, 2027-02-02 | 2.0 | Elena Volkova | 2027-02-02 | 2028-02 | in force |
| How we keep the Booking API up | 3, 2027-02-03 | 1.5 gets corrections only | Petr Ivanov | 2027-02-03 | 2028-02 | in force |
| If the Booking API is gone | 2, 2027-02-17 | the size in step 2 | Petr Ivanov | 2027-02-17 | with the next trial | in force |
| What you can count on | 2, 2027-02-10 | the times when the service is gone | Olga Smirnova | 2027-02-10 | with version 3 | in force |
| Retiring version 1.5 | 1, 2027-01-11; **2 waits** | the cash desk of a hotel | Elena Volkova | 2027-03-01 | 2027-05-03 | in force |
| Runbook | 1.5, 2027-02-01 | "The disk fills up" | Petr Ivanov | 2027-02-26 | 2027-03-12 | **in doubt** |
| Installing the Booking API 1.5 | 1.5, 2026-12-16 | - | Petr Ivanov | 2027-02-03 | when 1.5 ends | in force |
| Installing the Booking API 2.0 | - | - | Petr Ivanov | - | - | planned, 2027-03-31 |

A page lies in `docs/` under its name; its history there shows each earlier version. Olga Smirnova approves the rules and the plans; the runbook and the installation guides need the review only. The merge request shows both. We look at each page at least once a year, and with each new main version.
In a page in doubt, the first line says so.

## Who may read them

Everyone in the company. "What you can count on" goes to every hotel, "How we protect the data" to a hotel that asks.
"Security, internal" is for few, and so are its place and its state: ask Petr Ivanov.

## Copies that do not change by themselves

| Page | Who has it | As | Version | Since |
|---|---|---|---|---|
| If the Booking API is gone | support, red folder at its desk | paper | 2 | 2027-02-18 |
| | Olga Smirnova, at home | paper | 2 | 2027-02-18 |
| | Petr Ivanov, at home | paper | 2 | 2027-02-18 |
| | **Elena Volkova, at home** | paper | **1**, gets 2 on 2027-03-02 | 2026-12-14 |
| | file server, `files/runbooks/gone.md` | file | 2 | 2027-02-17 |
| Runbook | file server, `files/runbooks/booking.md` | file, copied each night | that of the repository | - |
| What you can count on | 24 hotels, by the mail address in `files/hotels` | PDF by mail | 2 | 2027-02-10 |
| | the two hotels new since 2027-03-01 | paper, with the contract | 2 | 2027-03-01 |

A new version is out when every line here has it. Whoever gets a new paper gives back the old one, and support shreds it.

## Taken out

| Page | When | Decided by | In its place | Kept |
|---|---|---|---|---|
| Plan of the Booking API 2.0 | 2027-02-22 | Olga Smirnova | nothing, it is done | archived in `docs/old/`, until 2028-02 |
| the wiki, 11 pages | 2026-11-16 | Olga Smirnova | what still held is in `docs/` | no |
````

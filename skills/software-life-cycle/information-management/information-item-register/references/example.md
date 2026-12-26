# Typical information item register

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# Our pages, and which version counts

The rules, plans and guides of the Booking API and their copies, as of 1 March 2027. Code, issues and decisions carry their own state and are not in here. Kept by Elena Volkova; the tool `docs-list` renews name, version and day of the first table each night.

A page lies in `docs/` under its name, with its earlier versions in the history. Olga Smirnova approves each version in its merge request. Everyone in the company may read them.

## Pages

| Page | Counts, since | Kept true by | Last review, next | State |
|---|---|---|---|---|
| Runbook | 5, 1 February | Petr Ivanov | 26 February, 12 March | **in doubt**: the restart is that of 1.5 and fails with 2.0. Petr Ivanov corrects it by 12 March; until then its first line leads to the right step, in #114 |
| Retiring version 1.5 | 1, 11 January | Elena Volkova | 26 February, 3 May | in force; version 2 waits for Olga Smirnova |
| Installing version 2.0 | none yet | Petr Ivanov | | planned for 31 March |
| If the Booking API is gone | 2, 17 February | Petr Ivanov | 15 February, after the trial in August | in force |
| What you can count on | 2, 10 February | Elena Volkova | 8 February, before 1 July | in force; hotels may read it too |
| How we protect the data | 2, 24 February | Petr Ivanov | 22 February, when a new kind of data comes in | in force |
| Registration form of the hotel association | edition of 2026 | Elena Volkova | 3 February, with the next edition | in force; from outside, not approved by us |

## Copies that do not change by themselves

| Page | Who has it | As | Version, since |
|---|---|---|---|
| If the Booking API is gone | Elena Volkova, at home | paper | **1**, 14 December 2026; gets 2 on 2 March |
| | Olga Smirnova, at home | paper | 2, 18 February |
| | support, red folder at the desk | paper | 2, 18 February |
| | Petr Ivanov, at home | paper | 2, 18 February |
| What you can count on | the 24 hotels in `files/hotels` | PDF by mail | 2, 10 February |

Whoever gets a new paper gives the old one back.

## Taken out

| Page | When, by whom | In its place | Kept |
|---|---|---|---|
| Plan of the Booking API 2.0 | 22 February, Olga Smirnova | nothing, 2.0 is out | in `docs/old/`, until February 2028 |
| Wiki, 11 pages on version 1.0 | 11 December 2026, Olga Smirnova | nothing, nobody runs 1.0 | no |
````

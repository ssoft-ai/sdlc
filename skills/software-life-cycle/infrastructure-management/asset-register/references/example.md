# Typical asset registers

The first example below is the register of a small company, after its yearly count.
Follow its form: what needs someone at the top, then the devices, then the programs and accounts, then what is gone, then how the count went.
The second is the list of a small open project that owns no device.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# What we own and pay for

Weber Hotel Software. The register of the platform team, kept by Marek Dahl. As of 2028-04-03.
In here is every device from 100 EUR on, everything that can hold data or open an access whatever it cost, and every program or account we pay for.
Not in here: the terminals at the hotels, which belong to the hotels, and the second one, which Lena Brandt builds for a hotel; what we buy as a service by contract, which stands in "Our suppliers"; what lies on the shelf; benches and other furniture; the documents.
Order: the letter of the kind, then the number. The number sticks on the device.

## Someone has to look at it

- **K-05 is missing** since 2028-02-07. It opens nothing any more. Marek Dahl writes it off on 04-17 if it does not turn up.
- **V-04 renews itself on 2028-06-01** for 180 EUR, and only one of its two places is used. Lena Brandt tells Marek Dahl by 04-28 whether one is enough; the last day to change it is 05-02.
- **D-04 has to go to its maker on 05-22,** its calibration ends on 06-08.

## Devices

| | What, maker, number of the maker | Obtained | EUR | With, where | State |
|---|---|---|---|---|---|
| S-03 | server TowerLine 440, Ferrant Computers, TL4-20771; 8 cores, 32 GB, two disks of 1 TB | 2023-03, Ferrant Computers | 2,150 | Marek Dahl; North, rack 4 | in use as `build-1`; new power supply 2028-01-12, 310 EUR, warranty until 2029-01-12 |
| S-05 | server StoreLine 80, Ferrant Computers, SL8-00412; four disks of 8 TB | 2026-12, Ferrant Computers | 3,400 | Marek Dahl; North, rack 6 | in use for the backups; warranty until 2029-12 |
| L-11 to L-13 | notebooks Fieldbook 14, FB-6871 to FB-6873 | 2024-09 | 1,150 each | the others of the calendar and the platform team, one each; names in `holders.csv` | in use |
| L-14 | notebook Fieldbook 14, FB-7730 | 2024-09 | 1,150 | Marek Dahl; cupboard of the platform team | in store since 2027-06-14, wiped |
| L-15 to L-20 | notebooks Fieldbook 14, FB-8101 to FB-8106 | 2025-02 | 1,190 each | in this order Jonas Weber, Olga Smirnova, Petr Ivanov, Elena Volkova, Jana Kovac, Lena Brandt | in use |
| L-21 | notebook Fieldbook 14, FB-9377 | 2027-06 | 1,240 | Nora Lindqvist | in use since 2027-06-14 |
| L-22 | notebook Fieldbook 14, FB-9410 | 2027-10 | 1,240 | Marek Dahl | in use |
| K-01 to K-04, K-06 to K-12 | second factors | 2026 and 2027 | 28 each | whoever has a notebook, one each; names in `holders.csv` | in use |
| K-05 | second factor | 2026-03 | 28 | was with Jana Kovac, who has K-08 now | **missing** since 2028-02-07; locked the same day |
| H-01 to H-04 | telephones for tests, two makers, oldest and newest | 2027-10, Fernhill Phones | 1,100 together | Elena Volkova; her desk | in use; H-03 lent to Jana Kovac until 04-14 |
| W-01 | card reader for the terminal | 2027-09-03 | 380 | Lena Brandt; bench 1 | in use |
| W-02 | key dispenser CardFeed 60 | 2027-08 | 900 | Lena Brandt; cabinet 2 | in store, as the spare one for the terminals |
| W-03 | the terminal for trials, made by ourselves: computer, screen, key dispenser | 2027-08 | 3,700, its parts | Lena Brandt; bench 1 | in use |
| P-02 | printer for key cards | 2026-05 | 640 | Lena Brandt; desk of the workshop | in use |

**Devices that measure**

| | What | Obtained | EUR | With | Calibrated |
|---|---|---|---|---|---|
| D-02 | meter for current and voltage | 2026-05 | 140 | Lena Brandt | not needed: nobody relies on its figure, the electrician brings his own |
| D-04 | temperature logger, for the trial of the terminal in the cold | 2027-06 | 210 | Lena Brandt | needed; 2027-06-08 by its maker, holds a year |

The file `holders.csv` lies beside this page, and names one person for each number.
L, S and H hold data. Before one leaves us, the company's IT destroys the disk and confirms it by mail.

## Programs and accounts, all in use

| | What | May be used by | Used by | Runs until | EUR | Decides |
|---|---|---|---|---|---|---|
| V-01 | Tallybook, the accounting program, always the newest version; since 2023-01 | two people | Jonas Weber, Olga Smirnova | ends with a month's notice | 34 a month | Jonas Weber |
| V-02 | account in the store for apps, first maker | the company | Petr Ivanov, Olga Smirnova | 2028-08-04, renews itself, ends by 07-04 | 95 a year | Olga Smirnova |
| V-03 | account in the store for apps, second maker | the company | the same | no end | 25 a year | Olga Smirnova |
| V-04 | DraftRoom 8, a tool for drawings; version 8.2. A stick and a booklet, both in cabinet 2 | two places | Lena Brandt | 2028-06-01, renews itself, ends by 05-02 | 180 a year | Lena Brandt |

The number of each licence lies in the vault, under the name of the entry. Everything else we work with is free, and is listed in "Where and with what we build".

## Gone, the last two years

| | What | Went | Its data |
|---|---|---|---|
| V-05 | web space at Quickhost, for our former site | ended 2026-11-30 | the pages lie in the repository `site`; the account was deleted by Quickhost, letter of 2026-12-07 |
| S-02 | the former backup server, 2019 | 2027-01-18, to the company's IT | disks destroyed, mail of 2027-01-20 |

## The count of 2028-04-03

Marek Dahl, with Lena Brandt in the workshop. Each device but K-05 seen; the lists of the accounts and the bills since January gone through.

- W-02 stood here as in use. It is the spare one; corrected.
- The bills showed 9 EUR a month for a board for drawings nobody had entered. Elena Volkova had tried it in January, and ended it on the same day.
- All others as written. Next in April 2029; whoever leaves us is gone through on their last day.
````

````markdown
# What the project owns (`docs/OWNS.md`)

As of 2027-05-03, kept by Marta. If she is gone, Ivo can get at everything marked *.

| | Pays | Until | Can get in |
|---|---|---|---|
| the name of our site | Marta, 14 EUR a year, given back from the donations | 2028-02-20, renews itself | Marta, Ivo * |
| account of the package index | free | - | Marta, Ivo * |
| the key that signs releases | - | 2028-12-31 | Marta; a sealed copy with Ivo * |
| the wiki | free | closed by its host on 2027-08-31 | all three |

We own no device. All that stands here is in use. Compared with what is there on 2027-05-03; again each May.
````

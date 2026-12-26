# Typical asset management plan

The example below is the plan of a small company whose products share a few parts, kept beside the list of these parts.
Follow its form: what the plan is to bring, what is shared, then the way of a part from the offer to its end.
Leave out an element whose condition does not hold.
Replace the content with that of the organization at hand.

````markdown
# How we keep what our products share

Weber Hotel Software. Version 1, 2027-05-24, kept by Elena Volkova.
In force by the decision of Olga Smirnova of 2027-05-26. Petr Ivanov, Jana Kovac and Lena Brandt read it before.

**Whoever needs something another team has made finds it, can rely on it, and hears when it changes.**

We are few, and several of us have written the time at a hotel anew. The page does its work when nobody writes again what stands on the shelf, and nobody learns of a new version from a failure.

"The shelf" is what several of our products use or are going to use: code, data for tests, templates. Which parts we make, and when a project has to look here, says the plan "Reuse across our products".
The model of our field, "Hotels, nights and arrivals", lies beside the list and is changed by its own rules. Not on the shelf: the documents of a product, which stay with it; devices and licences, which stand in the register of the platform team.

## What is there

| Part | What it is | Class | Keeper | State on 2027-05-24 |
|---|---|---|---|---|
| `hoteltime` | the time and the night at a hotel | code | Petr Ivanov | being made, by 2027-06-04 |
| `hotel-samples` | made-up hotels with bookings, for tests | data | Elena Volkova | being made, by 2027-09-17 |
| `runbook-template` | the outline of a runbook | template | Petr Ivanov | tried |

The list is the first page of the repository `shelf`. Each part has a class and some of the tags `time`, `booking`, `payment` and `operation`. Elena Volkova adds a tag when someone has looked for a part and not found it.

We thought of a single repository for the code of all products. Then every team would wait for every other at a release, and the calendar has its own days for that. So only what is shared lies together.

## How a part comes in

1. Anyone offers it in an issue of `shelf`, whether it was made for a product or for the shelf.
2. Elena Volkova and the keeper go through the table within a week.
3. Elena Volkova decides whether it meets the table, and enters it in the list. Whether we share something new is decided by the plan "Reuse across our products". What is missing stands in the issue; until it is there, the part stays where it is.

| Taken in when | Code | Data | Template |
|---|---|---|---|
| someone keeps it and has the time | yes | yes | yes |
| another product is going to use it, and we know which | yes | yes | yes |
| its description says what it is for, how it is used and where it does not fit | yes | yes | in its first lines |
| no name, address or setting of the product it comes from is left in it | yes | yes | yes |
| no guest and no hotel can be recognized in it | yes | yes | yes |
| its tests pass without that product | yes | - | - |
| someone other than the author has reviewed it | yes | yes | - |

What meets the table is **tried**. It becomes **proven** when it has been in use in two products for three months and no fault is open. Elena Volkova enters the grade in the list, and takes it back when that no longer holds. A new first number begins as tried.
Where a guest's money or key depends on a part that is only tried, whoever answers for the product has to agree.

## Where it is, and who may do what

Code and data lie in the package registry of our repository host, templates in `shelf` itself. The description lies beside each part. The platform team backs up both each night.
Everyone in the company may read and take. A new version comes from its keeper by a merge request that someone else has approved.

Each January Elena Volkova takes every part out once, by its description alone.

## Versions

Every version has a tag. The first number changes when a user has to change something, the second when something is added, the third when only errors are corrected.
The keeper decides on a change. Before the first number changes, the keeper asks every product that uses the part.
We correct the last version of each first number, and the former first number for six months after a new one is out.

## Questions, faults and news

Write an issue in `shelf`. The keeper answers within two working days, and the same working day when a product stands still.

A job reads the lock files of our products each Monday and writes into `users.md` who uses which version of the code and the data. Who takes a template enters it there.
The keeper writes of a new version, a fault or an end in `#shelf`, and opens an issue in each product that uses the part.
A month after a product has taken a part, its keeper asks how it goes and adds the answer to `users.md`.

## Who knows what

Payments and time zones: Petr Ivanov. Hotels and their desks: Elena Volkova. Calendars and their files: Jana Kovac. Devices: Lena Brandt. Ask them; what you have to ask twice is worth a page.

Petr Ivanov shows the others on 2027-06-08 how a package is made, an hour. Taking one needs nothing new.

## Outside

`hotel-samples` may go to a firm that builds something for us, for that work only. Nothing else leaves the company.
Packages from outside do not come onto the shelf; each product takes them in by its own rules.

## How a part goes

A part goes when nobody has used it for a year, when its keeper leaves and nobody takes it within four weeks, or when a better one is there.

1. Elena Volkova asks everyone in `users.md`, and decides.
2. The list says "going", until when, and what to take instead. The users have six months.
3. The part leaves the list. Its versions stay in the registry, so that an old release can still be built.

## Each January

Elena Volkova goes through the parts with their keepers: does each still meet the table, and is it worth the time it takes? What comes out goes into the report on reuse.

The keepers need about half a day a month together. It is planned in "Reuse across our products".
````

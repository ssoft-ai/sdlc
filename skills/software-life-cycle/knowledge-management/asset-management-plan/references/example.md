# Typical asset management plan

Follow the form of the example below, and replace the content with that of the organization at hand.

````markdown
# How we keep what our products share

For the Booking API, the calendar and the terminal. In force since 26 May 2027 by the decision of Olga Smirnova. Nobody should write again what another team has. The documents of a product stay with it.

## What is shared

The list is the first page of the repository `shelf`; Elena Volkova keeps it. On 26 May:

| Part | For | Class | Keeper | State |
|---|---|---|---|---|
| `hoteltime` | the time and the night at a hotel | code | Petr Ivanov | being made, by 4 June |
| `runbook-template` | the outline of a runbook | template | Petr Ivanov | in |

## How a part comes in

Anybody offers one by an issue in `shelf`. Elena Volkova decides within a week. What is missing stands in the issue, and the part waits until it is there.

| It comes in when | Code | Template |
|---|---|---|
| somebody keeps it, and their lead has given the time | yes | yes |
| a second product is named that is about to use it | yes | yes |
| its first page says what it is for and where it does not fit | yes | yes |
| no data of a hotel or a guest are in it | yes | yes |
| its tests pass without the product it comes from | yes | |
| somebody other than its author has reviewed it | yes | |

## While it is used

- **Place:** code in our package registry, templates in `shelf`. Everybody may read; a change goes in by a merge request the keeper answers within 3 working days.
- **Versions:** the first number changes when users have to change something; the former one is corrected for 3 more months.
- **Questions and faults:** an issue in `shelf`, answered within 2 working days.
- **News:** each Monday a job reads from the lock files who uses what, and writes it into `users.md`; whoever takes a template enters it there. The keeper opens an issue in each product concerned, for an end too; for a fault that endangers bookings or data the same day, with a call, and closes it when the correction is in use.

## How it goes

When nobody has used it for a year, or its keeper leaves and nobody takes it over within 4 weeks, Elena Volkova asks whoever used it last, and decides. The list then says what to take instead, and until when it is kept: 3 months, as each of our products is released at least once in that time. Its versions stay in the registry.

## Looking back

Each January Elena Volkova goes through the parts with their keepers: does each still meet the table, and is it worth its time?
````

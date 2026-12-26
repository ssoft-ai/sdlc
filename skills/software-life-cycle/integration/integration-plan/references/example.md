# Typical integration plan

The example below is the plan by which a small web service is connected to a further payment provider and to the calendar of another team.
Follow its form: the parts and their interfaces first, then the steps with their checks.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Connecting ExamplePay and the calendar to the Booking API

Approved by Olga Smirnova on 2027-01-12.

## Parts

| Part | Obtained | Expected |
|---|---|---|
| Booking API with payments by ExamplePay | made by our team, by the plan of the payments | 2027-01-14 |
| ExamplePay, test account | bought from ExamplePay | in use since 2027-01-08 |
| Calendar, field `paid` | made by the calendar team, by its own plan | 2027-01-20, can be late |

| Interface | Between | Described in |
|---|---|---|
| start of a payment | Booking API, ExamplePay | ExamplePay's API reference, version 3 |
| notice of a payment | ExamplePay, Booking API | the same, section on notices |
| `GET /bookings/{id}` with the new field `paid` | calendar, Booking API | `docs/api.md` |

## Steps

The payment comes first: ExamplePay is the part we know least, and the calendar can wait.

| Step | Adds | Ready before | Check before going on |
|---|---|---|---|
| 1, 2027-01-14 | the start of a payment, with a script standing in for the notices | the test account | a test payment is seen in ExamplePay's console with the amount and the number of the booking; a notice sent by the script confirms the booking |
| 2, 2027-01-15 | ExamplePay's own notices, in place of the script | an address of staging ExamplePay can reach, set up by Petr Ivanov by 2027-01-14 | a paid booking becomes confirmed (BR-21); the same notice sent twice confirms it once; a refused payment leaves the slot free (BR-22) |
| 3, 2027-01-18 | the field `paid`, read by a sample reader in place of the calendar | nothing further | the reader shows the booking as paid |
| 4, 2027-01-20 | the calendar itself, in place of the reader | the calendar's change on its staging | a paid booking is shown as paid in the calendar (BR-23); the checks of step 2 pass again |

The script sends the notices of the reference only. It does not show how late or in which order ExamplePay sends them.
The reader reads the field as the calendar will, and shows nothing of how the calendar displays it.

## Finding a fault

Each call to and from ExamplePay is logged with the number of the booking. ExamplePay's console shows what it sent and what it received.

## Duties

Petr Ivanov performs steps 1 to 3 and corrects the Booking API. Jana Kovac of the calendar team performs step 4 with Petr Ivanov and corrects the calendar.
A fault of ExamplePay goes to its support. Olga Smirnova is told of the result of each step the same day, in `#booking`.

## Risks

The calendar is late: the release goes out after step 3 without the mark in the calendar, on Olga Smirnova's decision.
````

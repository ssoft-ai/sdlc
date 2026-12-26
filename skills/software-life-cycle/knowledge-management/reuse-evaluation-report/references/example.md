# Example of a reuse evaluation report

Follow the form of the example nearest to the work.
Leave out an element whose condition does not hold.
Replace the content with that of the organization at hand.

The look back of a small company on a first half year of sharing:

````markdown
# Did sharing pay off?

2028-01-10, by Olga Smirnova with Elena Volkova, for Jonas Weber and Jana Kovac. Answered on 2028-01-17.
From the start on 2027-05-12 to 2027-12-31. The first report on "Reuse across our products".

**The hours are right everywhere now, which was the point. It has cost 19 days and saved 14, so in days it has not paid. We should go on, take in the stand-in for payments, and drop the template for runbooks if nobody else has taken it by the end of June.**

## The goals

| | Wanted | Found | |
|---|---|---|---|
| on the way | three products take the time and the night from the same part by 2027-07-31 | since 2027-07-22 | reached |
| G-1 | no hotel reports a wrong hour after 2027-10-31 | none did; in March three had called | reached |
| G-2 | each part is used by two products | two of the three parts are | **missed** |
| G-3 | 13 days saved | 14 | reached |

Everything planned is done. The terminal took `hoteltime` 3 days late, the calendar 6; `hotel-samples` came a week late. No date of a product moved for it.

## Who uses what

| Part | Product | Version | Since | How it goes |
|---|---|---|---|---|
| `hoteltime`, the time and the night at a hotel | Booking API | 1.0, then 1.1 | 2027-06-30, 2027-10-12 | "Two places less to correct" |
| | calendar | 1.0, then 1.1 | 2027-07-22, 2027-10-28 | good, but it heard of 1.1 by chance |
| | terminal | 1.0 | 2027-06-28 | good; needs nothing of 1.1 |
| `hotel-samples`, made-up hotels | terminal | 1.0 | 2027-09-27 | "I would not have thought of a guest with three rooms" |
| | the trial of the arrivals app | 1.0 | 2027-11-08 to 2027-11-12 | with it we found that a guest was checked in twice |
| `runbook-template` | Booking API, where it comes from | - | 2027-05-24 | |

`hoteltime` is proven since 2027-10-01, `hotel-samples` is still tried. Nothing was retired.
The calendar has no use for `runbook-template`: its runbook is written, and Jana Kovac sees no gain in moving it.

## Cost and gain, in days

| Cost | Planned | Spent |
|---|---|---|
| the shelf | 1 | 1 |
| the model of the field | 2 | 2 |
| `hoteltime` made | 4 | 5 |
| the terminal takes it | 1 | 1 |
| the calendar takes it | 2 | 3 |
| `hotel-samples` made | 2 | 2 |
| questions and faults | 3 | 4 |
| this look back | 1 | 1 |
| **together** | **16** | **19** |

| Saved | Days | Estimated by |
|---|---|---|
| the terminal did not write the time and the night itself | 5 | Lena Brandt |
| the calendar did not have to correct its own | 3 | Jana Kovac |
| the terminal did not make up bookings for its tests | 4 | Lena Brandt |
| nor did we for the trial of the arrivals app | 2 | Elena Volkova |
| **together** | **14** | |

In 2028 the parts will cost about 6 days, and what is recommended below 3 more. We know of about 3 days they will save, on the stand-in for payments. So in days it will not pay in 2028 either, unless another product comes: that saves about 5. What a right hour spares a hotel is not in these figures.

## What else could be shared

- **The stand-in for ExamplePay.** The Booking API has one, and in September the terminal wrote another in 3 days. Nobody asked on the shelf, since it was not there. Offered by Petr Ivanov today.
- Texts for guests in German and English: the terminal and the booking pages have their own. We have not looked at how much is the same.

## What we can do, and with what

- Petr Ivanov and, since autumn, Lena Brandt make packages. Jana Kovac takes them without help, and has made none.
- The registry and the list do. `users.md` is made by itself and was right in the three products we looked at.
- **Missing:** the issue in each product for a new version is opened by hand. For the calendar it was forgotten, and it took 1.1 two weeks after the Booking API.

One fault was found in the parts, on 2027-10-05: `hoteltime` 1.0 refused a hotel in a zone it did not know, with a message nobody understood. Corrected in 1.1.

## Does the plan still fit?

The field is right: all that was used belongs to it. The rule "look first" worked for what is on the shelf. It cannot help for what another product has and nobody has offered.

## How we know

Use: `users.md`, compared with the lock files. Cost: the tracker, except the 4 days for questions, which are the keepers' own estimate. Savings: estimates of those named, against writing it themselves. We asked all four who took part, on 2028-01-06.

## Recommended

1. Go on for 2028, with 6 days for the parts there are: three products rest on them, and the hotels no longer call after a change of the clock.
2. Take in the stand-in for ExamplePay, 2 days, so that a change of theirs is followed once.
3. The job that makes `users.md` opens the issues for a new version as well, half a day, so that nobody is forgotten.
4. Drop `runbook-template` if nobody but the Booking API has it by 2028-06-30: a part for one product needs no shelf.
5. Each quarter we ask each product what it has made that another could need, half a day in the year. Nobody offered the stand-in by themselves.

## Decided

2028-01-17, Jonas Weber, Olga Smirnova and Jana Kovac: all five. Jonas Weber backs it for 2028 with 9 days. Petr Ivanov brings the stand-in onto the shelf by 2028-02-25. Elena Volkova changes the job by 2028-02-11, asks the products each quarter, and looks at the template on 2028-06-30. Olga Smirnova changes the plan by 2028-01-21.
````

The answer to a question, given in an issue:

````markdown
> Can I change what `night_of` returns? Who would notice?

The Booking API and the calendar, both on `hoteltime` 1.1, and the terminal on 1.0. That is from `users.md` of 2027-11-15, made from their lock files. The terminal finds the booking of a guest by it, so ask Lena Brandt first.
````

# Example of a reuse proposal

Follow the form of the example nearest to the work.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

A proposal to take a shared part into a product, kept as an issue of the product:

````markdown
# Take `hoteltime` 1.0 into the terminal

Lena Brandt, 2027-06-07. Completed on 2027-06-28; see the end.
Please decide by 2027-06-11: on 2027-06-14 I begin with "find the booking of tonight" (F-1).

**The terminal asks `hoteltime` which night it is, and does not work it out itself.** It lies on the shelf since 2027-06-04.

## What for

At 00:40 the booking of a guest is one of yesterday, and it counts for this night. The Booking API and the calendar have to see it the same way, or the guest stands before a screen that knows no booking. With the same part everywhere they do.

## Does it fit?

Tried this morning on the computer of the terminal in the workshop, with the arrivals of a made-up hotel.

| We need | |
|---|---|
| the night a moment belongs to, after midnight too (F-1) | yes, `night_of` |
| the same without a connection (X-1) | yes, it asks no one |
| the right night when the clock changes | yes, its tests hold both changes of this year |
| the right time in the first place | **no**: it takes the time it is given. I set the clock of the terminal by the header `Date` of the Booking API at each answer |

It takes a night to end at 12:00. The guests of the Lindenhof leave by 10:00, so that suits us.

It needs Python 3.11 or later; the terminal has 3.13. It brings the list of time zones, `tzdata`, half a megabyte, and nothing else.

## What it costs

A day to take it in, and about an hour for each new version, which I look at with each release of the terminal. Writing it myself: 5 days, by what the Booking API needed for its dates, and a further place to get it wrong.
Asking the Booking API for the night would be simpler still, but does not work without a connection.

## What speaks against it

- It is new, and only tried. A key depends on it, so Jonas Weber has to agree to that too.
- Petr Ivanov keeps it and has agreed. When he is away, a fault waits. I review its changes, so I can correct it.

Decides: Jonas Weber, who answers for the terminal.

## Evaluation

2027-06-09, Elena Volkova, for the shelf: it suits this use. Limit: a hotel whose night does not end at 12:00 cannot be served yet. Before the terminal goes to a second hotel, ask when its guests leave.

## Decision

2027-06-10, Jonas Weber: yes, also to a part that is only tried. The trial with 40 guests comes before anyone is alone with it at night.

## Done

2027-06-28: works in the terminal in the workshop. It took a day, as thought. Entered in `users.md`.
````

An offer to other teams, not decided yet, kept as an issue where the shared parts are:

````markdown
# Offer for the shelf: our stand-in for ExamplePay

Petr Ivanov for the Booking API, 2028-01-10. Submitted.

A small server that answers like ExamplePay, slowly or wrongly if asked to. It is `tests/pay_standin/` in the Booking API, 400 lines, written by me.

- **Who needs it:** the terminal. In September Lena Brandt wrote one of her own in 3 days; hers cannot refuse a card yet. She will move to this one.
- **What for:** both products test payments without the test server of ExamplePay, and against the same answers.
- **Fits as it is?** Not quite. It knows the numbers of our bookings; that has to go. 2 days, by me. The terminal changes the address it calls.
- **Needs:** Python 3.11 or later, no other package.
- **Risk:** ExamplePay changes, and the stand-in still says yes. Each quarter I run the same calls against their test server, about an hour.
- **Instead:** leave both as they are. Then each change of ExamplePay is followed twice.
- **Keeper:** me.

Elena Volkova, does it meet the table? Please by 2028-01-14. Jonas Weber, Olga Smirnova and Jana Kovac decide on 2028-01-17 whether we share it. If yes, I make it in February.
````

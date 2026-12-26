# Example of user documentation

Follow the form of the example nearest to the work.
Leave out an element whose condition does not hold.
Replace the content with that of the product at hand.

A help page for the front desk of a hotel:

````markdown
# Bookings at the front desk

For the staff of a hotel that takes bookings with the Booking service, version 1.5. You need an account with the role **Front desk**; the manager of your hotel creates it under **Team**. Sign in at `booking.example` with your e-mail address; **Sign out** is at the top right.

- [See who arrives today](#see-who-arrives-today)
- [Move a booking to another date](#move-a-booking-to-another-date)
- [Cancel a booking](#cancel-a-booking)
- [When something does not work](#when-something-does-not-work)

You cannot take payments here. Guests pay when they book, or at your desk.

## See who arrives today

Open **Bookings**. You see today's arrivals, the next one on top. Choose another day with the arrows beside the date.

A booking is **confirmed** when it holds a room, and **cancelled** when it no longer does. A guest's request that you have not answered does not appear here; you find it under **Requests**.

## Move a booking to another date

A guest calls and wants to come a day later.

1. Open the booking and choose **Move**.
2. Choose the new date. Days without a free room of this type are grey.
3. Choose **Move booking**.

The booking shows the new date, and under it "moved from 12 January". The guest gets an e-mail with the new date.

**The old room is free at once.** Another guest can book it in the next minute. To move back, choose **Move** again; that works only while the room is still free.

## Cancel a booking

1. Open the booking and choose **Cancel booking**.
2. Choose whether the guest gets an e-mail.
3. Choose **Cancel booking** again.

The booking is shown struck through for 30 days and then disappears from the list. **A cancelled booking cannot be brought back.** Make a new one for the same guest instead.

## When something does not work

| You see | It means | Do this |
|---|---|---|
| "This room has just been taken" | someone else booked it while you were choosing | choose another day; the booking has not changed |
| "This booking has been changed. Load it again" | a colleague changed it at the same time | load the page and look at the booking before you go on |
| the booking has moved, but the guest got no e-mail | the address is wrong or missing | correct it under **Guest**, then **Send again** |
| you are asked to sign in again | you did nothing for 30 minutes | sign in; what you had not saved is lost |
| the page does not open | the service is down | support tells you when it is back; go on with the evening mail of arrivals |

## What we keep

The name, the e-mail address and the telephone number of a guest, until a year after the stay. Your hotel sees them; we look at them only to solve a problem you reported. When a guest asks for their data, choose **Guest data** in the booking to get or delete them.

## Help

support@booking.example; you hear from us the next working day. When no guest can book or a booking is lost: 555-0140, day and night.
Tell us the number of the booking; it stands at the top of its page. Never send a password.
````

The usage part of the README of a command-line tool:

````markdown
## Usage

Convert a price list into the format of the booking service:

```console
$ pricelist convert prices-2027.csv
prices-2027.json written: 48 prices, 2 lines skipped
  line 17: no price
  line 31: "32.01.2027" is not a date
```

The input is not changed. An existing output file is overwritten; keep it with `--no-overwrite`.

| Option | Meaning | Default |
|---|---|---|
| `-o`, `--output <file>` | where the result goes; `-` writes it to the screen | the name of the input, with `.json` |
| `--currency <code>` | the currency of prices without one, such as `EUR` | none; such a line is skipped |
| `--no-overwrite` | stop where the output file exists | |
| `--strict` | stop at the first line that cannot be read, and write nothing | |

It ends with 0 when a file was written, with 1 when it was not, and with 2 when an option is wrong. Skipped lines do not change that; use `--strict` in a script.

Something wrong? Open an issue with the command, the message and, where you may share it, the line of the file.
````

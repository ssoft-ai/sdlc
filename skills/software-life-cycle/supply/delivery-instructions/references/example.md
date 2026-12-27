# Typical delivery instructions

Follow the form of the example below, and replace the content with that of the product at hand.

````markdown
# Booking button 2.2.0 to hotels with a website of their own

## For us

| When | What | Who | It worked when, and if not |
|---|---|---|---|
| 2 March 2027 | start the job `publish` on `button-v2.2.0`: it puts the tested files at `booking.example/button/2.2.0/` | Petr Ivanov | the job is green; if not, nothing is out: correct it and start again |
| after that | put the button on our trial page by the part below | Elena Volkova | a test booking arrives; if not, Petr Ivanov takes the files out, and the next try is 2.2.1 |
| after that | send the part below to the hotels in `files/own-websites` | Elena Volkova | no mail comes back within the hour; if one does, call the hotel |
| 1 June | look in the log which websites still load 2.1 | Petr Ivanov | none does; Elena Volkova offers the others to do it with them |

---

# For the hotel: how to put version 2.2.0 of the button on your website

With it guests choose their room on a telephone without zooming. Exchange it by 30 June 2027; after that 2.1 is switched off, and the button on your website does nothing.

You need the right to change your website; if a company looks after it, pass this page on. It takes ten minutes, and guests can book meanwhile. We are there on 555-0140, Monday to Friday, 08:00 to 18:00.

1. Save a copy of the page the button is on.
2. Sign in at `booking.example/account` and copy the two lines under "Button 2.2". Take them from there only, never from a mail: they hold a check sum, by which the browser refuses files that are not ours.
3. On your page, put them in the place of the two lines that hold `button/2.1`.
4. Only if your website has more than one language: write the language of the page into the second line, such as `data-language="fr"`.
5. Open the page and book a room for "Test". The booking stands in your list of arrivals; cancel it there. If it does not, go back and call us.

## Going back

Until 30 June 2027 you can put the saved page back at any time. Nothing is lost: all bookings are with us.
````

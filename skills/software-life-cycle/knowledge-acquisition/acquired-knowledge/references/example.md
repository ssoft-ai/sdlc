# Examples of acquired knowledge

Follow the form of the example nearest to the work.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

What a small company found out for a model that reads mails:

````markdown
# Which mails cannot wait until the morning

For the night reader, a model that reads the mails to support@booking.example outside working hours, and wakes the person on call or lets them sleep.
Version 2, 2028-08-09, in force, kept by Nora Lindqvist. Put in force on the word of Olga Smirnova.
Change from version 1 of 2028-04-14: K-5 names lost phones too, after the night reader let such a mail wait on 2028-07-22. Told to Elena Volkova, who labels the mails, on the same day.

**In it:** how one tells from a mail of a hotel, in German or English, whether somebody has to look at it before 08:00 of the next working day.
**Not in it:** what is to be done then, which is in the runbook; mails on the terminal, which is looked after by its own team.

What counts: what we have promised the hotels today, then the word of whoever answers their mails, then what the mails show. No mail from before 2026.

## Where it comes from

| | |
|---|---|
| E | Elena Volkova, who answers the hotels: talks on 2028-04-05 and 2028-04-07, over 40 real mails, half of them urgent. Read and confirmed by her on 2028-04-12 |
| L | Maria Lungu, manager of the hotel Seeblick: by telephone on 2028-04-06, on how she writes when something is wrong. Confirmed by mail the next day |
| M | Mr Lindner, hotel Lindenhof: by telephone on 2028-04-06. Asked twice to read what I wrote down; no answer |
| P1 | "What you can count on", version 3, section "Help, by our time" |
| P2 | "How we protect the data of the Booking API", of 2027-11-26, section "What could happen, and what we do" |
| P3 | "What we offer hotels", of 2027-12-01 |
| P4 | "The arrivals app becomes a service of ours", version 1, section "What could go wrong" |
| T | the tracker: 214 mails that came outside working hours from 2026-01-01 to 2028-03-31. 17 of them could not have waited, and all 17 did |

Not used: lists of "urgent" words from the web. They are about shops, and K-6 speaks against them.

## What we know

| | A mail that | | From |
|---|---|---|---|
| K-1 | says that no guest can book, in whatever words: "page is white", "nobody gets through to the payment" | wakes us. **Except** on a Tuesday from 04:00, when we have announced work | P1; T, 9 of the 17 |
| K-2 | says that a single guest cannot book | waits: nearly always it is the phone of the guest. **Except** when it leaves open whether others can | E |
| K-3 | says that a booking is lost or doubled | wakes us, also when the arrival is weeks away | P1; see "Where they disagreed" |
| K-4 | says that somebody sees guests of another hotel, or that a list of guests is open to anyone | wakes us | P1 |
| K-5 | says that a key has got out, or that a phone or a tablet with the app is lost | wakes us: it reads the names of guests until the hotel withdraws the key | P2 for the key; for the phone see "Where they disagreed" |
| K-6 | says "urgent" or has many exclamation marks | may be either: 31 of the 214 did, and only 5 of these could not wait. The worst ones are short and calm: "Page is white. Is that you?" | T; E and L say the same |
| K-7 | speaks of "the guests", "nobody" or "since this evening" | speaks for K-1, as more than one guest is concerned | **concluded** by me from 6 mails in T |
| K-8 | says that the calendar or the app stands still, and bookings run | waits: the desk works with the list of the evening | P3; E |
| K-9 | says that the list of the evening did not come | waits, as the page shows the same. **Except** when the page does not open either: K-1 | M, **not confirmed**; E thinks so too |

In these mails "the system" can mean the booking page, the calendar or the computer at the desk (E). A mail that says no more than "the system is down" counts as K-1.

## Where they disagreed

- **A doubled booking in six weeks (K-3).** Elena Volkova: that can wait for the morning. P1 promises 30 minutes, day and night, for any of them. Olga Smirnova, 2028-04-12: the promise holds.
- **A lost phone (K-5).** P4 says that the hotel withdraws the key itself, so we let it wait. The desk that wrote on 2028-07-22 did not know how. Olga Smirnova, 2028-08-07: it wakes us.

## What nobody could tell us

- Whether a hotel with a Booking API on its own server may wake us: we promise it no figures, and none has written at night. Until Olga Smirnova has decided, by 2028-09-01, it does.
- How hotels write in other languages. We have 6 such mails, none of them urgent. The night reader is not taught them, and wakes us for each.

## Where it went

K-1 to K-5, K-8 and K-9 into `labels.md`, by which the mails are labelled; K-2, K-6 and K-7 into the choice of the doubtful mails the model learns from. K-5 is also a rule before the model, since 2028-08-09.

When one of P1 to P4 gets a new version, I read the pieces that name it before it is in force. I look at those from T again each April.
No guest is named here. Mr Lindner and Maria Lungu know what we asked them for. Only our company reads this page.
````

The rules behind the prompt of a small open project, in the file beside it:

````markdown
# What the labeller knows, and who said so

For `prompt.md`, which has a language model put a label on each new issue. Kept by the agent of the project. 2028-05-05, in force since Marta said yes on the same day.
Only which label; not whether the issue is right. Asked, by chat, were those who work on the issues, as their word counts, also against older labels: Ivo on 2028-05-03, Sanne on 2028-05-04. Both have read this.

1. Something saved is gone or comes back different: `storage`, also when it is written as a question. (Ivo; such an issue lay as `question` for a month and was a real loss)
2. The README says otherwise than the program does: `documentation`. (Sanne)
3. "How do I ...", and the README answers it: `question`. It does not answer it: `documentation`. (Sanne)
4. None of these: `other`. (**supposed** by the agent; Marta looks through `other` each week)

Ivo and Sanne disagreed on wrong examples of storage in the README. Marta, 2028-05-05: `documentation`.
Missing: issues in other languages than English. There has been none.
Each rule goes into `prompt.md` under the same number. When the README gets a new structure, Sanne reads 2 and 3 again.
````

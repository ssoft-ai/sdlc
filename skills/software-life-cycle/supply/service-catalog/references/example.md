# Example of a service catalog

Leave out an element whose condition does not hold.
Replace the content with that of the organization at hand.

The page of a small company for its customers, and the page beside it for those who work there:

````markdown
# What we offer hotels

Weber Hotel Software. Holds from 2027-12-01. Kept by Elena Volkova.
New: the arrivals app.

For hotels, and for owners of several. Something you need is not here? Write to support@booking.example.
You will not find payments here: ExamplePay carries them out, by a contract of its own with you. The network and the devices in your house are yours too, except the terminal.

## The same for everything

All of it is on offer today, where nothing else is said.

| | |
|---|---|
| When it runs | day and night, except for work we have announced |
| No guest can book, a booking is lost or doubled, or the guests' data is open to anyone | 555-0140, day and night, taken up within 30 minutes |
| Anything else | support@booking.example or 555-0140, Monday to Friday, 08:00 to 18:00, answered the next working day |
| Work that you could notice | on a Tuesday from 04:00; you hear of it a week before |
| Who gets in | your people with an account, which support sets up with the rights you name; programs and phones with a key, which you make and withdraw on your page. Give each its own, and tell us at once when one has got out |
| Giving something up | as your contract says |

## Bookings

Your guests make, change and cancel bookings on your page, day and night. You see arrivals and departures, get the list of the next days each evening, and connect programs of your own.

| | |
|---|---|
| For | every hotel |
| We promise | 99.5 % of the requests in a month without an error, half of the answers within 300 ms; after a loss back within 4 hours. All of it: "What you can count on" |
| You need | a browser; for your own programs version 2 of the interface |
| You get it | a week after the contract is signed; we bring over the bookings of your old program with you |
| Costs | as in your contract |
| Answers for it | Olga Smirnova |

## Bookings on your own server

The same service, run by you in your house or at your provider. We give you each version, the guide and our help; you see to the server, the backup and the updates.

| | |
|---|---|
| For | hotels with someone who looks after a server |
| We promise | no figures, as we do not run it. Faults are corrected in the newest version 2 |
| You need | a Linux server with Docker 27 and PostgreSQL 15 or later |
| You get it | by a talk with Olga Smirnova; we agree on a day and are there on it |
| Costs | as in your contract |
| Answers for it | Olga Smirnova; for the server you |

## Calendar

Every booking in the calendar your desk works with. It shows them; you change them under "Bookings".

| | |
|---|---|
| For | every hotel with "Bookings" |
| We promise | no figures. When it stands still, work with the list of the evening |
| You get it | switched on by support, within two working days |
| Costs | nothing beside "Bookings" |
| Answers for it | Jana Kovac |

## Arrivals app: new

The arrivals of today and the 7 next days on the phone of your desk, and checking in, also when your network is down. It does not make or change bookings.

| | |
|---|---|
| For | every hotel with version 2 of "Bookings" or "Bookings on your own server" |
| We promise | no figures. When it does not work, take the list of the evening |
| You need | a phone with Android 11 or iOS 17, or later |
| You get it | from the store of your phone; sign in with a key from your page |
| Costs | nothing beside "Bookings" |
| Answers for it | Olga Smirnova |

## Self check-in terminal: not to be had yet

Guests who come at night check in and get their key by themselves. It stands at the Lindenhof. Would you like one? Tell Jonas Weber, jonas@booking.example; you hear when there is a day for it.
````

````markdown
# What hangs on what

For us only. Holds from 2027-12-01. Kept by Elena Volkova; each line confirmed by whoever answers for the service, last on 2027-11-29.

| Service | Run by | Rests on | On it rest |
|---|---|---|---|
| Bookings | Petr Ivanov, Elena Volkova, Nora Lindqvist | the platform team: servers, database; Postbird: mails to guests and hotels; Nameworks: `booking.example`; ExamplePay: payments | calendar, arrivals app, terminal, programs of the hotels |
| Bookings on your own server | the hotel | our registry of images; ExamplePay | the arrivals app of that hotel, its programs |
| Calendar | the calendar team | Bookings | the desks |
| Arrivals app | Petr Ivanov; Halden Mobile corrects until 2028-11-19 | Bookings, on the platform or in the house; the stores of both makers | nothing |
| Terminal | Lena Brandt; Jonas Weber answers for it | Bookings, ExamplePay, the locks of the Lindenhof | the guests of the Lindenhof who come at night |

**When Bookings fails:** the calendar and the app show what they have read last, and guests cannot book. Support tells the hotels, and Lena Brandt calls the Lindenhof.

An entry changes with the release that changes the service; it is a line in the release plan. Each June and November Elena Volkova asks everyone in the table whether their lines still hold.
Olga Smirnova decides on what we offer, Jonas Weber on the terminal.
````

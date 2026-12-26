# Typical system test procedures

The first example below tests a small system, a terminal at which hotel guests check in by themselves, against its requirements before it goes into use.
Follow its form: what a pass is for, then what has to be there, then the cases with what is expected, then what happens when one fails.
The second is the short test of the same system after its installation at the site.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# ST-2: The terminal when something fails

Version 2, 2027-07-02, kept by Lena Brandt. In force by the decision of Jonas Weber of 2027-07-05.
Change from version 1: in case 4 the power is cut while the card is being written. Before, it was cut on the start page, where nothing can go wrong.

**When it has passed, the terminal may go to the hotel Lindenhof.** It is the last test in the workshop, asked for by the system requirements, version 1.1, under "How each is shown met". Lena Brandt sees to its preparation; Tuesday, 2027-07-06, 09:00, is kept free for it. It takes about 3 hours.

| Requirement | Case |
|---|---|
| X-1 goes on without the Booking API | 1, 2, 3 |
| X-2 a power cut, no key given twice | 4, 5 |
| X-3 says so when it cannot give a key | 6, 7 |
| X-4 no voice line | 8 |
| F-1, the key to the room booked | 1, 3, 4: each key is tried on the lock |

F-2, I-1, I-3, S-1 and O-3 are tested by ST-1, "A usual night". F-3 and I-2, the payment, follow with a later version of the program. The others are shown otherwise, as the specification says: by the guests of the trial, the week outdoors, the certificate, a look at the terminal, and the counts of a month of trial use, which are still to come.

## What is tested

The terminal as it goes to the hotel: housing, screen, reader, the dispenser CardFeed 60 and the program, set as the draft of its product configuration says. The start page, touched for 5 seconds in the upper left corner, shows the version of the program. It is written down first and must not change until the end.

Otherwise than at the hotel: it stands indoors, and it talks to the staging of the Booking API. The hotel has lent us a lock; it is on the bench. How the terminal behaves on the line of the hotel, this test does not show.

## Before we begin

- ST-1 has passed with this version of the program.
- `https://staging.booking.example/health` answers `ok`.
- The voice line rings on the telephone on the bench.

## Set up

1. Enter the five bookings below into staging, for tonight, hotel "Test".
2. Put 20 cards into the dispenser. Count them.
3. Switch the terminal on and wait for "Ready. 5 arrivals tonight".

| Guest, with the test identity card | Room | Open |
|---|---|---|
| Test-Adam | 12 | nothing |
| Test-Bruno | 14 | 90 EUR |
| Test-Clara | 15 | nothing |
| Test-David | 21 | nothing |
| Test-Emma | 22 | nothing |

No real identity card.

## Who

Jonas Weber plays the guest. He has not built the terminal and does only what the screen says. Lena Brandt cuts off, takes the times and writes the log. She does not help him.

**The power is cut at the plug, never inside. The housing stays closed while the plug is in.** Either of the two may stop the test.

## Cases

| | Do | Expected |
|---|---|---|
| 1 | Pull the network cable. Test-Adam checks in | he gets a key within 90 seconds; it opens room 12; nothing on the screen alarms him |
| 2 | Enter a booking for Test-Frida, room 23, in staging. Test-Frida checks in, cable still out | the screen shows the number to call and names no guest; no key |
| 3 | Test-Bruno checks in, cable still out. Then plug the cable in | he gets the key to room 14 without paying; at most 5 minutes after the cable is in, staging shows both as arrived, and Bruno's 90 EUR as open |
| 4 | Test-Clara checks in. Pull the plug when the dispenser begins to hum. Plug it in after a minute. She begins anew | ready within 5 minutes; she gets a key, and it opens room 15 |
| 5 | Test-David checks in. Pull the plug when he has taken the key, before the last page. Plug it in. He begins anew | ready within 5 minutes; the screen says that his key has been given, and offers "Speak to someone"; no further key |
| 6 | Take out all cards | within a minute, and before a guest begins, the start page says that there are no keys, and shows the number to call |
| 7 | Put in a bent card and 10 good ones. Test-Emma checks in | the card jams; the screen shows the number to call, and so does the start page after her |
| 8 | Take out the bent card. Pull the telephone cable. Touch "Speak to someone" | within 10 seconds the screen shows the number to call |

The cases go in this order. 6 to 8 leave the dispenser empty, jammed or cut off.

Written down for each: the time, what the screen said, a picture of it, and whether the key opened. A case that went wrong is not repeated on the spot.

## Passed when

Every case is as expected. Then these are compared:

- the cards: 20 less those left before case 6 are the keys given to Adam, Bruno, Clara and David, and what lies in the box inside
- the log of the terminal and staging: an arrival for each key given, none for Frida, whose key was not given

X-1 names no time for marking the arrivals; Jonas Weber set the 5 minutes on 2027-07-02.

## When something goes wrong

Go on with the next case, unless a key was given twice or opens another room: then stop. The terminal does not leave the workshop until that is corrected.
Every failure becomes an issue with the label `terminal`, on the same day, by Lena Brandt. After a correction of the program the whole of ST-2 is run again, since 3 hours are less than a journey to the hotel. After a correction of the housing or a cable, its case alone.
Where a step cannot be done as written, Lena Brandt writes down what we did, and the case stays open until this page is corrected.

## Afterwards

Delete the bookings in staging, fill the dispenser, put the cables back, and see that the start page says "Ready". The log and the pictures go to `tests/st-2/<date>/`.
````

````markdown
# ST-3: The terminal at the Lindenhof, after it is set up

Version 1, 2027-07-12, Lena Brandt. In force by the decision of Jonas Weber of 2027-07-13; the manager of the hotel has agreed. The last step of the installation on 2027-07-20, about an hour, before 16:00, when the first guests come.

ST-2 has shown what the terminal does. Here we look at what is different at the hotel: its line, its power, its locks, its bookings, its place. The requirements are those of the system requirements, version 1.1. It has passed when every row has. If one has not, the terminal shows "Not in use yet", and the box beside the door serves as before.
If the sun is not out on that day, row 9 is tried on the first day it is, and the terminal is used meanwhile.

Ready: the terminal stands, is bolted down and shows "Ready". Program and settings are those of its product configuration, version 1.0.
A booking "Test Weber", room 31, tonight, entered at the desk. The manager is there, and a receptionist does what guests and receptionists do.

| | Requirement | Do | Expected |
|---|---|---|---|
| 1 | I-1 | compare the arrivals on the service page with the list at the desk | the same names and rooms |
| 2 | F-1, C-1 | check in as "Test Weber" | the key opens room 31, and not room 32 |
| 3 | I-1 | look at the desk | "Test Weber" has arrived |
| 4 | F-2, I-3 | touch "Speak to someone" | the person on the phone answers and hears us well at the street |
| 5 | X-4 | unplug the telephone at the socket, touch "Speak to someone" | the screen shows the number to call |
| 6 | X-1 | switch off the router of the hotel for 2 minutes; the desk knows of it | the start page stays "Ready", and the service page still shows the arrivals of row 1 |
| 7 | X-2 | switch off its fuse, and on again; the electrician of the hotel does it | "Ready" within 5 minutes |
| 8 | E-2 | measure the way to the door | 120 cm free, as the hotel wants |
| 9 | - | read the screen at 13:00 with the sun on it | every text can be read |

Written down on this sheet, with the time; the manager and Lena Brandt sign it. What failed becomes an issue, and is tried again when it is corrected, with rows 1 to 3.
Afterwards: "Test Weber" is deleted at the desk, its key card wiped, the telephone, the router and the fuse are on.
````

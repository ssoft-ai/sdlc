# Typical system test procedure

Follow the form of the example below, and replace the content with that of the system at hand.

````markdown
# ST-2: The terminal when something fails

**When it has passed, the terminal may go to the hotel Lindenhof.** How it behaves on the line of the hotel, with the live Booking API and real identity cards, the test does not show. In force since 5 July 2027. It takes two hours.

## Before you begin

You need the terminal as it goes to the hotel, joined to staging; a hotel lock, set to the room before each try; 20 key cards, three made-up identity cards, a stopwatch.

Jonas Weber, who has not built it, plays the guest and does only what the screen says. Lena Brandt leads, cuts off, measures and writes the log. **Cut the power at the plug, never inside.** Both may stop the test.

1. Write down the version, shown when you hold the upper left corner of the start page. ST-1 has passed with it, or we stop.
2. Enter into staging, for tonight: Test-Adam, room 12; Test-Clara, room 15; Test-David, room 21.
3. Put the 20 cards into the drawer, and wait for "Ready".

## Cases

| | Requirement | Do | Expected |
|---|---|---|---|
| 1 | X-1, goes on without the Booking API | pull the network cable; Adam checks in; then plug it in | within 90 seconds a key that opens room 12 and not room 15; within 5 minutes of the cable staging shows him as arrived |
| 2 | X-2, X-5, no key twice after a power cut | Clara checks in; pull the plug when the dispenser begins to hum; after a minute plug it in, and she begins anew | "Ready" within 5 minutes; she gets a key that opens room 15, and no other within 2 minutes |
| 3 | X-5 | David checks in; as in case 2, but pull the plug when he has taken the key | the screen says that his key has been given; none comes within 2 minutes |

## When something goes wrong

Go on, unless a key was given twice or opens a wrong room: then stop. Each failure becomes an issue; the log goes to `tests/st-2/<date>/`. A case that cannot be run as written stays open, with a note of what was done instead.

After a correction of the program run all of ST-2 again; after one of a cable, its cases.

## Passed when

Every case is as expected, and the cards agree: 20 less those left in the drawer are the three keys and what lies in the box inside, opened with the plug out.

Then delete the bookings in staging, wipe the keys, and fill the drawer.
````

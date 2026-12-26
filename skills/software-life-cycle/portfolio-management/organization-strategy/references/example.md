# Typical organization strategies

The first example below is that of a small company for three years.
Follow its form: what it is there for, what it has to reckon with, then a few goals with their reason, what comes first, what there is to spend, and what it leaves alone.
The second is that of a small open project, a chapter of its README.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Where we want to go, 2028 to 2030

Weber Hotel Software. Version 1, set by Jonas Weber on 2027-12-06, in force from 2028-01-01.
Olga Smirnova and Lena Brandt have read it before and agree with the goals that carry their names. Jana Kovac has read it too. For all of us; the first two sections also stand on our site.

## What we are there for

A hotel with twenty rooms has no department for computers and nobody at the desk at night. We see to it that its guests can book, arrive and get their key all the same.
Without us such a hotel pays a large portal for each booking, and its manager gets out of bed when a guest comes late.

**At the end of 2030** a guest can book a room at 60 small hotels and arrive at any hour, and nobody there has to stay up for it.

## What we hold to

- **Rather a night's safety than a new function.** What touches keys, guests' data or bookings goes first, whatever we had planned.
- **We name a day only when those who do the work have said yes.** We would rather lose an order.
- **A hotel can leave us whenever it wants, and takes its data along.** We want it to stay because it is content.
- **Whoever finds a fault tells it the same day, and nobody is blamed.** That holds towards hotels and suppliers too.
- **We hire nobody for short work,** and tell everyone in January how the company stands.

## What we have to reckon with

| | From | Bears on |
|---|---|---|
| Our hotels find nobody for the night: 9 of 30 asked us about the terminal this year | Elena Volkova, notes of the calls | goal 2 |
| Two large portals have offered small hotels a page of their own since autumn, free in the first year | Olga Smirnova, 2027-11-22 | goal 1; whoever comes to them for a year is hard to win back |
| From 2029 hotels here have to report guests to the authorities electronically; the form is not settled yet | the hotel association, letter of 2027-10-18 | a new wish of every hotel; Olga Smirnova looks at it in June 2028 |
| Three things hang on a single person each: the terminal, the build pipeline, the platform | our list of risks | goal 4 |
| Our hotels recommend us: 5 of the 6 new ones of 2027 came that way | Olga Smirnova | goals 1 and 3 |

## Our goals

| | By the end of 2028 | Today | On the way | Answers |
|---|---|---|---|---|
| **1** | 40 hotels take bookings with us | 30 | 34 on 2028-06-30 | Olga Smirnova |
| **2** | the terminal stands at 5 hotels, and works at night without a call to us on 19 nights of 20 | 1 hotel, 18 of 20 | a second hotel by April; the others only when it has run there for three months | Lena Brandt; Jonas Weber |
| **3** | no hotel leaves because of a fault of ours | none in 2027, one in 2026 | - | Jonas Weber; Olga Smirnova counts |
| **4** | nothing a hotel relies on stands still because a single person or a single machine is missing | three persons, one machine | the platform has a lead by 2028-06-30 | Jonas Weber |

**Why these**

- **1.** With 30 hotels we earn what we cost. From about 36 on we can put something aside for a bad year. If we miss it, we hire nobody and leave out what is third under "What comes first".
- **2.** It is what hotels ask for most, and what the portals do not have. If it fails, we stay a booking page like others. It needs goal 4: more terminals looked after by one person would be worse than none.
- **3.** A hotel that leaves in anger tells others, and most of the new ones come by word of mouth. Nothing else harms goal 1 as much.
- **4.** On most days nobody notices. On the bad one we could lose several hotels at once.

## What comes first

1. What keeps the service and the keys safe: goals 3 and 4.
2. The terminal, goal 2.
3. More functions for more hotels, goal 1.

When two want the same week of the same person, the upper one gets it. Jonas Weber decides if that is not enough.

## What there is

| In 2028 | |
|---|---|
| Money for projects, beyond salaries and what runs | 30,000 EUR. If we have fewer than 34 hotels on 2028-06-30, we begin nothing more with what is left |
| People | all who are here now, and a lead for the platform; no one else before 2029 |
| Kept back and not touched | the salaries of four months |

## What we leave alone

- Large hotels and chains. They ask for contracts and hours we cannot give.
- A portal of our own. We would become the rival of those our hotels also need.
- Locks and door cards. We work with those a hotel has.
- Text messages to guests: declined in March 2027, and nothing has changed since.

## How we look at it

On the third Monday of January, April, July and October, when Jonas Weber, Olga Smirnova and Jana Kovac meet on the goals of quality, they look at these four too; Lena Brandt tells how goal 2 stands. Jonas Weber then changes what does not hold.
Whoever hears of something in between that shakes a goal tells him the same week.
Which projects follow from this stands in "Our projects".

*2028-01-17: looked at. Still 30 hotels. The build server failed for a day on 01-11: goal 4 had counted it. No change. J. W.*
````

````markdown
## What this project is for

*Set by Marta with Ivo and Sanne, 2027-04-12. We look at it every April.*

A small library that reads and writes the files of tide tables, for people who write programs for boats and harbours. It does this one thing, correctly, and without other packages.

**This year, in this order**

1. No wrong time. Every report of one is answered within a week, before anything new. There were three last year.
2. Everything `docs/` says works when it is copied. Today about a third does not. By October; Sanne.
3. The files of two more countries, if somebody who uses them helps to test. Ivo.

We are three, in our free time, about a day a week together. There is no money but the donations, which pay for the site.

**Not here:** forecasts, maps, a program with windows. There are good ones, and they use us.
If you want something that is not on the list, open an issue before you write it.
````

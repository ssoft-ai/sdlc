# Typical domain model

The example below is the model of a small field that several products of a company share.
Follow its form: what belongs to the field, its words, what holds everywhere, where the products may differ, then how they are built.
Leave out an element whose condition does not hold.
Replace the content with that of the domain at hand.

````markdown
# Hotels, nights and arrivals

Version 2, 2027-10-04, kept by Petr Ivanov. In force by the decision of Olga Smirnova of 2027-10-04. Gone through with Jana Kovac, Lena Brandt, Elena Volkova and the manager of the hotel Lindenhof.
Change from version 1 of 2027-05-31: a hotel may set the hour at which its night ends (V-1). `hoteltime` follows with 1.1.

## What it is for

The Booking API, the calendar, the terminal and the arrivals app deal with the same guests. This page says what each of them means by a night, an arrival or a booking, so that they agree and can share parts.
Whoever begins something new in one of them takes the words from here, checks the rules, and chooses among "Where they may differ". It does not say what a product has to do, nor how its tables look.

| Belongs to it | Does not |
|---|---|
| hotels, rooms, bookings, nights, arrivals | what a room costs, and the payment |
| the time at the hotel | the shifts of the staff, breakfast, cleaning |
| who may see a guest's name | how a door is opened |

In doubt was the search for free rooms: it is a matter of the Booking API alone and stays out.

**What is needed of it.** Guests want the room they booked, for the nights they booked. The desks want to see the same thing on every screen, also when the network is down. We who build it need words that can stand in code, and rules a test can check. Expected next: hotels with rooms in more than a house.

**Where it comes from.** The Booking API 2.2, the calendar, the requirements of the terminal and of the arrivals app, and a morning each at the desks of the Lindenhof and the Seeblick. V-2 for the app is only supposed: it is still being built.

## Words

| Word | Means | Do not say |
|---|---|---|
| hotel | a house with its rooms, with a time zone of its own | property, site |
| booking | the promise of a room from an arrival to a departure; `booked`, `changed` or `cancelled` | reservation, order |
| night | from the evening of a day to the hour at which the hotel lets it end; called by the day of the evening | date |
| guest | whoever is going to sleep in the room; may be another person than who booked | customer |
| arrival | the coming of a guest for a booking; `expected` or `arrived` | check-in, which is what a guest does at the desk or the terminal |
| time of the hotel | what the clock in the hotel shows | local time, which may be that of the phone |

## How they hang together

```mermaid
erDiagram
    HOTEL ||--|{ ROOM : has
    ROOM ||--o{ BOOKING : "is promised by"
    BOOKING ||--|{ NIGHT : covers
    BOOKING }o--|| GUEST : "is for"
    BOOKING ||--|| ARRIVAL : "awaits"
```

All products show bookings and know the night. Beyond that, some take a booking, change it, or mark an arrival.

## What holds everywhere

1. A room is promised to at most a single booking for a night. Otherwise a guest has no bed.
2. A person is shown the time of the hotel; what is stored or passed on is a moment that can be told in any zone. Otherwise the change of the clock moves an arrival.
3. A night belongs to the day on whose evening it began. At 00:40 the booking of yesterday counts. Otherwise a guest who comes late has no booking.
4. An arrival marked twice is a single arrival. Two desks can mark it without a network.
5. A guest's name is shown only to the guest and the staff of the hotel. Where someone sleeps concerns nobody else.

## Where they may differ

| | Choices | Settled | Today |
|---|---|---|---|
| V-1 end of the night | 12:00, or an hour the hotel sets | by each hotel, in the Booking API | all at 12:00; the Seeblick has asked for 14:00 |
| V-2 without a network | stand still and show the last state with its time; or go on with the arrivals loaded before | with the design of the product | calendar: stands still. Terminal and app: go on |
| V-3 arrivals | only shown, or marked too | with the design of the product | calendar: shown. Terminal and app: marked |
| V-4 names | shown or not | with the design of the product | calendar and terminal: not. App: to the desk |

Who goes on without a network (V-2) and marks arrivals (V-3) has to send the marks later, each with a number of its own, so that rule 4 holds.

## How the products are built

```mermaid
flowchart LR
    C[Calendar] --> B(Booking API)
    T[Terminal] --> B
    A[Arrivals app] --> B
```

- The Booking API alone keeps bookings and arrivals. The others ask it, and keep at most a copy with its time.
- They ask only through its published interface. None of them asks another.
- The night and the time are worked out by `hoteltime`. A product that cannot use it takes them from the Booking API.
- Screens, storage and language are each product's own.

A product conforms when the tests "same everywhere" pass with it: 14 cases for the rules 1 to 5, on the made-up hotels of `hotel-samples`.

## Neighbours

| Field | Passes | Who depends on whom | We ask of it |
|---|---|---|---|
| payment, ExamplePay | to us: whether a booking is paid | we on it | an answer that can be asked for again; we go on without it, and the bill waits |
| doors and keys | from us: the room and the nights | it on us | that a key works for these nights only |
| the staff's own calendars | from us: rooms and times, without names | they on us | nothing |

## What there is to share

| Part | For |
|---|---|
| `hoteltime` | night, time of the hotel; rules 2 and 3, V-1 from version 1.1 on |
| `hotel-samples` | the tests of all rules |

Both are on the shelf, each with its description.

## The form of this page

Words as a table, because the desks correct it with us. Things as an entity diagram, products as a flow diagram, both in Mermaid, which our repository shows. Rules as numbered sentences, so that a test can name them. More kinds of diagrams we do not use.
The names in the code and in the interfaces take the words from here. The coding standards of the products say so.

## Changing it

Write an issue in `shelf`. Petr Ivanov asks the other products and, where a word of the desks is touched, Elena Volkova asks two hotels. Olga Smirnova decides.

**Departs from it today:** the calendar says "check-ins" on its screens where we say arrivals, as its screens are older than this page. It changes that with its next version, by 2027-12-17.

**Open:** a booking for several rooms. No product knows it, and 4 hotels have asked. Elena Volkova finds out by 2027-11-26 what they mean by it.
````

# Example of an operational concept

Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

The concept of a small new system, a terminal at which hotel guests check in by themselves:

````markdown
# How guests will check in at night

Self check-in terminal for the hotel Lindenhof. Version 2, 2027-03-22.
Agreed on 2027-03-24 by the manager of the hotel, two receptionists and Jonas Weber.
Change from version 1: at night the hotel has a person on the phone, not only a number that rings at the desk.

## What it is for

The reception is empty from 22:00 to 06:00. A guest who arrives then should get the key without a receptionist, and never stand outside without help.

## How it goes today

A late guest calls the day before. The receptionist puts the key into a box beside the door and sends the code. About every second night someone comes who has not called: then the manager gets out of bed, or the guest goes to another hotel. The bill stays open until the departure.

## Who

| | Wants | Matters |
|---|---|---|
| Guest, 3 to 8 a night, up to three at once | the room, soon | tired, often for the first time here, with luggage; some speak only English; some use a wheelchair |
| Receptionist, two in turns | a quiet evening, no surprises in the morning | learns it beside the work; new ones come each summer |
| Person on the phone, at night | to help from afar | is not in the house and sees nothing but the bookings |
| Manager | no call at night | |
| Anyone passing by | - | the terminal stands at the street |
| Someone who wants a room for nothing, or to learn who stays here | a key, or a name | may know the name of a guest; is alone with the terminal at night |

## Where, and with what

Under the roof at the entrance, in winter too. It works with the bookings in the Booking API, the payments of ExamplePay, the locks of the rooms and the telephone line of the hotel. The locks and the line stay as they are.

The terminal finds the booking, takes the payment and gives the key. Breakfast, changes of the room and complaints stay with the reception.

## A usual night

1. At 21:45 the receptionist fills the dispenser, sees on the screen that everything is ready, and goes home.
2. At 23:50 Ms Berger arrives. The screen greets her in German and English. She lays her identity card on the reader.
3. The terminal shows her booking: one night, two persons, 90 EUR open. She pays by card.
4. The key comes out, and the screen shows the number of the room and the way to it.
5. In the morning the receptionist sees who has come, and who has not.

## Other nights

- **No booking found.** The guest has booked by another name. The screen offers "Speak to someone". The person on the phone asks who booked, for which nights and at what price, finds the booking and lets the terminal go on.
- **Payment does not work.** The guest gets the key all the same. The bill waits until the departure.
- **The line of the hotel is down.** The terminal knows the arrivals of the night and goes on. For a booking made since then it shows the number to call, and the guest calls from their own phone.
- **The power of the street fails.** A few minutes after it is back, the terminal is ready again. Until then a sign beside it shows the number.
- **It cannot give a key.** It says so before a guest begins, and shows the number to call. The person on the phone gives the code of the box beside the door.
- **After midnight.** At 00:40 the booking is one of yesterday. It counts for this night.
- **Someone tries the name of another.** Without the identity card of the person who booked, or a word of the person on the phone, there is no key, and the screen names no guest.

## What changes

The receptionists no longer put out keys and codes; they fill the dispenser. The hotel pays a person on the phone, together with two other hotels; the agreement runs until the end of 2027. Before the first night each receptionist fills it once without help, and the box beside the door gets one key for each floor.

While we build it, a receptionist tries each new step with us, an hour every other week. During the trial with guests a receptionist stays at the desk at night.

The hotel fills and cleans the terminal. We look after the program from afar; for the rest someone comes, two hours away.

## Left out

Keys on the guest's telephone: the locks cannot do it, and new ones cost more than the terminal. A receptionist at night for the three hotels: about four times the cost of the phone.

## Not sure yet

- That 9 of 10 guests manage alone. We try it with 40 guests before the hotel accepts the terminal.
- Who answers the phone after 2027. The manager settles it by September.

What it costs and what it is worth stands in the assessment of 2027-03-01.
````

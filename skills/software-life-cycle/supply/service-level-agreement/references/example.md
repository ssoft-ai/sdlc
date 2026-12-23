# Example of a service level agreement

Leave out an element whose condition does not hold.
Replace the content with that of the service at hand.

What a small company promises its customers, as an annex of the contract with each of them:

````markdown
# What you can count on: the Booking API

Annex B of your contract with Weber Hotel Software. Version 3, from 2027-07-01 until the contract ends. Agreed with each hotel by its signature under the contract, or by mail between 2027-05-17 and 2027-06-18.

Changed from version 2 of 2027-02-10: the limit of use, and what you get when we miss the first row.

It covers the booking service on `booking.example`: guests make, change and cancel bookings, and your own programs read them. It does not cover a Booking API on a server of your own, payments, which ExamplePay carries out by your contract with it, and the network in your house.

## The service, day and night

| | We promise, in each calendar month | That means |
|---|---|---|
| Requests answered without an error | 99.5 % | about 3 and a half hours in a month without the service, at most |
| Half of the answers within | 300 ms | a guest does not notice a wait |

Measured at the gateway, the entrance to our service, over all hours of the month. An error is an answer with a number from 500 on. Our own checks of the service are left out. Work we have announced counts like any other failure. What you see on `booking.example/status` is the same measurement.

The promise holds for up to 3 requests a second from your house; the busiest hotel has 2. If more come, those of your programs wait before those of your guests, and we call you.

It does not count when your key is wrong or withdrawn, or when a program of yours sends what the description of the interface does not allow.

## Help, by our time

| You have | Turn to | We take it up | When |
|---|---|---|---|
| no guest can book, a booking is lost or doubled, or the data of guests is open to anyone | 555-0140 | within 30 minutes | day and night |
| anything else | support@booking.example | by the next working day | Monday to Friday, 08:00 to 18:00 |

Not content? Olga Smirnova, olga@booking.example, answers within 5 working days; after that Jonas Weber, jonas@booking.example.

## If the service is lost as a whole

Your guests can book again within 4 hours. Bookings since the last backup may be gone, at most those of a day. Until then you work by the list of arrivals you get each evening at 22:00.

## You hear from us

- of a failure that keeps guests from booking: by mail within the hour, and again when it is over
- of work that you could notice: a week before; we do it on a Tuesday from 04:00
- of a new version: before it comes. We support the one before for four months at least
- of what we have reached: by the third working day of each month, by mail

## We need from you

- a person we can reach when something is wrong, with a telephone number that is up to date
- keys only in the hands of those who need them; tell us at once when one has got out
- your programs on a version we support

## If we miss it

Fewer than 99.5 %: you pay a tenth less for the month, and a quarter less below 98 %. You need not ask for it; it stands on the next bill.
Three months in a year below 99.5 %: you may leave at the end of any month.
For the other rows we owe you an explanation in the report of the month, and no money.

## Changes

We look at this page each May, with your answers to our questions of February. A change holds when you have agreed to it. If you do not, the version you have goes on for a year.
````

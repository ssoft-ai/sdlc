# Example of an information security plan

Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

A plan of a small service, which it also gives to the hotels that ask:

````markdown
# How we protect the data of the Booking API

Version 2, 2027-02-24, by the decision of Olga Smirnova, maintainer.
Change from version 1: hotels sign in with keys only, since 2.0.
What would help someone to break in, such as limits and names of accounts, stands in "Security, internal".

Covers our service, its database, its backups and our repository. The servers, the network and the buildings are protected by the platform team, by "Security of the platform"; it may reach our database only with one of us, and has agreed to that in writing. ExamplePay holds the card data, by its contract with each hotel; none of it reaches us. We read the yearly report of its auditor.

## What we hold

| | Where | Whose | Who may read it |
|---|---|---|---|
| guests: name, e-mail, telephone, dates of the stay | database, backups | the hotel's | the hotel; we, only to solve a problem it reported |
| bookings and prices | database, backups | the hotel's | the same |
| accounts and keys of the hotels | database, only as a hash | ours | nobody |
| logs: address, time, request, without the content | platform, as long as the agreement with the hotels asks | ours | the three of us who work on the service |
| code | repository | ours | everyone |
| issues | tracker | ours | us; what a hotel writes stays in our company |

It must not happen that a hotel sees the guests of another, that guest data gets out, or that bookings are lost. We have promised the hotels this in the agreement, section "Data".

## What could happen, and what we do

| | Answer | In effect |
|---|---|---|
| a program asks for the bookings of another hotel | every query carries the hotel of the key; a test covers each address of the API | yes |
| a key of a hotel gets out | the hotel withdraws it on its page and makes a new one; a key ends after a year | yes |
| someone tries keys one after the other | after some wrong ones the address is closed for a time | yes |
| a hole in a library | a check each night; we act within the times of "How we handle problems" | yes |
| one of us takes a copy of the data home | reading the production database is recorded, and Olga Smirnova looks through the record each month | **from 2027-03-15** |

Petr Ivanov runs these and keeps them up, except the last, which is Olga Smirnova's. On the first Monday of a month he compares the wrong keys, the closed addresses and the holes found with those of the months before.

Each July we go through what we hold and ask who could get at it, and how. What could reach the data of guests, we always answer. For the rest Olga Smirnova sets the damage against the cost of the answer, and decides what we live with.

## Access

Olga Smirnova grants and withdraws it, in an issue. Each of us has an account of their own with a second factor.
Production: Petr Ivanov and Elena Volkova; Olga Smirnova only reads. On the day someone leaves, their access ends. In January and July we go through the list; last on 2027-01-18, one account removed.

## Secrets

In the vault of the platform, under `booking`. The service reads them when it starts; they stand in no file, no issue and no chat.
Each is changed once a year, and at once when it has got out: first the new one, then a look into the logs for whoever used the old one. The steps for the key of the calendar are in "Renew the key of the calendar".

## Guests' data

On their way they are encrypted: between a browser or a program and us, and between us, the database and the backup.
We hold them so that the hotel can expect its guest and reach them, and for nothing else.
Kept for the hotel until a year after the stay, then deleted each night; in the backups they are gone 30 days later.
Staging and our own machines hold made-up guests. For the monthly trial a backup is restored on staging, open to two of us only, and deleted the same day.
A guest who asks about their data is sent to the hotel. The hotel gets or deletes the data of a guest on its page; support helps.

## Changes

Each change is reviewed by another person. One that touches sign-in, keys or a query on guests is also read for the question "whose data can this reach?", and the review says so.

## When something happens

Tell 555-0142 at once, at night too, even when you are not sure. Nobody is blamed for a false alarm, or for having caused it.
First stop it, such as by withdrawing the key; keep the logs; then look for the cause. The rest is in "How we handle problems".
Support tells the hotels concerned within the hour: what, whose data, what we do. Olga Smirnova writes to them when it is over.

Someone outside who finds a hole writes to security@booking.example. They get an answer the next working day.

## Us

Whoever joins reads this page with Olga Smirnova before the first access, and each of us again within a year. A hotel is told with each new key how to keep it.

Olga Smirnova answers for our keeping to this page. A departure from it needs their word and an issue with an end date. Now open: none.

Olga Smirnova checks the page each July, and after each incident. In February 2027 the platform team looked at the keys of 2.0: two findings, both corrected.
````

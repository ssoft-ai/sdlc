# Typical information security plan

Follow the form of the example below, and replace the content with that of the service at hand.

````markdown
# How we protect the data of the Booking API

Holds from 24 February 2027. Olga Smirnova answers for it.

The platform team protects the servers and the backups, and reaches the data only with one of us, by "Security of the platform". ExamplePay holds the card data, by contract with each hotel.

## What we hold

| | Where | Who may reach it | Deleted |
|---|---|---|---|
| guests and their stays | database, backups | the hotel; Petr Ivanov and Elena Volkova, for a problem the hotel reported | a year after the stay |
| keys of the hotels | the same, only as a hash | nobody | when the hotel withdraws them |
| logs: time, address, request, without names | platform | the two, and Olga Smirnova, against faults and misuse | after 90 days |

The backups lose what is deleted 30 days later.

## What could happen

| | Against it | In effect | Kept up by |
|---|---|---|---|
| A hotel sees the guests of another | each query carries the hotel of the key; a test tries every address with a foreign key | yes | Petr Ivanov |
| The database is deleted or made unreadable | a nightly backup our accounts cannot delete; each month one is restored on trial | yes | Petr Ivanov |
| Somebody reads the data on their way or on a stolen disk | both are encrypted | yes | Petr Ivanov |
| One of us looks at guests without need | each reading is recorded out of their reach; a look each month | from 15 March 2027 | Olga Smirnova |

## What we keep to

- Olga Smirnova gives an access, once the person has read this page. Each account has a second factor. When somebody leaves, she, or Petr Ivanov when she is away, ends theirs the same day and has the secrets they could read exchanged.
- Secrets lie in the vault of the platform. One that got into the repository, an issue or a chat is exchanged at once.
- Our own machines and staging hold made-up guests. On the day of the trial only the two can open staging, and the backup is deleted by evening.
- A change to sign-in, keys or a query on guests is read by a second person.
- Olga Smirnova may allow a departure, with a last day.
- In January, July and after an incident she holds accounts and settings against this page.

## When something happens

1. Call 555-0140 at once, day and night, even in doubt. Nobody is blamed.
2. Whoever answers stops it, and saves the logs before cleaning up.
3. Within the hour they tell the hotels concerned what is known so far.

Outsiders report a hole to security@booking.example.
````

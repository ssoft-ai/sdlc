# Typical service requirements

Follow the form of the example below, and replace the content with that of the service at hand.

````markdown
# Our second backups farther away, from 1 March 2028

For the Booking API. Version 1, agreed by Olga Smirnova and Petr Ivanov on 14 January 2028.

The second copy of the bookings lies in a town 12 km from our servers, on the same river. A flood could take both, and no hotel would know who comes. Making the copies and restoring them stays with us.

By our log a copy has 3 GB, twice as much as a year ago. One is made each night.

## What the service has to do

Without a "must" we do not take it; by a "should" we compare the offers.

| | Requirement | | Shown by |
|---|---|---|---|
| K-1 | A copy of up to 10 GB, sent at 03:00, is there whole by 05:00 | must | a file of that size, sent by us |
| K-2 | Each copy stays for 30 days, and is then deleted | must | its list of copies, which we can read |
| K-3 | Until then nobody can change or delete a copy, we included | must | we try to |
| K-4 | The copies lie at least 50 km from our servers | must | the address, in the offer |
| K-5 | We can fetch a copy at any hour without asking anybody, and have it within an hour | must | we fetch one on a Sunday |
| K-6 | We choose how long a copy stays, up to a year | should | the offer |
| A-1 | A copy that did not come is told to our alarm the same morning | must | we leave one out |
| H-1 | A person answers on working days, 08:00 to 17:00 | should | a call |
| B-1 | The copies of the last 30 days are taken over on the first day | must | its list on 1 March |
| E-1 | We can leave with a month's notice, and fetch every copy until the last day | must | the contract |

## What we do for it

- We encrypt each copy, and keep the key.
- We tell the provider a week before the copies outgrow 10 GB.
- Petr Ivanov speaks for us, and answers within a working day.
````

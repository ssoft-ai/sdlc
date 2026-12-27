# Typical knowledge management record

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# What we have learned about the Booking API

Newest on top. The hotels can read this too, so it names no guest, no hotel and no key. The day at the end of an entry is the last on which we saw that it holds.

## The import of a calendar seems to hang

It is still running. Look at `/admin/imports`, and do not start it again while it runs: a second start doubles the bookings.

Holds for the import from files, not for the calendar connection. Ends with #108, which refuses the second start.
Seen twice, first on 19 January 2027; the second time it took an afternoon to put the bookings right.

*3 February 2027. Ask Petr Ivanov.*

## After a server gets a new address, a job can stop halfway and report nothing

Search our scripts for the old address before the change. Run each job you find by hand after it, and see that it comes to its end.

Holds for our own scripts; the platform team looks after its jobs itself.
Seen once, with #103: the nightly dumps were still copied but no longer deleted, until the disk was full.

*29 January 2027*

## `402 currency_not_enabled` in production, though the payment passed in the test

Before a release that touches payments, pay a small amount in production in each currency, and cancel it. To repeat the test in the test environment shows nothing: it takes every currency.

Holds for version 3 of the interface of ExamplePay; we have not tried version 4.
From our trial in January 2027, in which one of three currencies failed. ExamplePay confirms that in production each currency is switched on for each account.

*20 January 2027. Ask Petr Ivanov.*

## The log shows nothing at the time a hotel names

The log tells the time in UTC. For a hotel in Berlin look an hour earlier in winter, two in summer.

Holds for the logs of the service and the gateway; the alarms tell the time of Berlin.
Noticed on a request to support.

*7 December 2026*
````

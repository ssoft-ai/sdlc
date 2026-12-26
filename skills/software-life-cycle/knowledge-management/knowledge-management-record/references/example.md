# Example of knowledge management records

Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

A list a project keeps in its repository, with a record that has a page of its own:

`````markdown
# What we have learned

About running and changing the Booking API. Everyone may read this, also the hotels; so no names of guests or hotels, and no keys. Who wrote an entry stands in the history of the file.
Newest on top. The date tells when we last saw that it holds. In January and July Petr Ivanov goes through the list.
Where a rule or a check does the job, the entry goes.

## The import of a calendar doubles bookings when it is started twice

An import that seems to hang is still running. Do not start it again; look at `/admin/imports` first.
Holds for the import from files, not for the calendar connection. Ends with #108, which locks a second start.
Seen twice, on 2027-01-19 and 2027-02-03. The second time it took an afternoon to sort out the bookings.
*2027-02-03. Tag: import. More from Petr Ivanov.*

## After a server gets a new address, a job can fail halfway without a sign

Look for every job that names the old address, run it once, and see that it comes to its end.
Holds for our own scripts. The jobs of the platform team are theirs.
Learned from the incident of 2027-01-27 (#103): the nightly dumps were still copied but no longer deleted, and filled the disk.
*2027-01-29. Tag: operation.*

## Trying out the payment provider

Has a page of its own: [ExamplePay in the test environment](payment-test.md).
*2027-01-20. Tag: payment.*

## The log tells another time than the hotels

The log is kept in UTC. Turn it into the time zone of the hotel before you compare it with what a hotel says on the phone.
Holds for the logs of the service and of the gateway. The alarms show our time already.
Noticed on a request of 2026-12-07, when we looked at the wrong hour and found nothing.
*2026-12-07. Tag: support.*
`````

The page `payment-test.md`:

````markdown
# ExamplePay in the test environment

**A payment that passes in the test environment of ExamplePay can fail in production, because the test environment does not check the currency.** So test each currency with a real payment of a small amount before a release that touches payments, and cancel it.

- **Applies to** ExamplePay, for its interface version 3. We have not tried version 4.
- **You recognize it by** the answer `402 currency_not_enabled`, which never comes in the test environment.
- **How we know:** trial of 2027-01-14 to 2027-01-20. Of three currencies that passed in the test environment, one failed in production. ExamplePay has confirmed that this is so by design.
- **Why:** currencies are switched on for each account in production; the test account has all of them.
- **Without it** guests who pay in that currency could not book, and we would hear of it from the hotels.

Last found to hold on 2027-01-20. Written by Petr Ivanov, who has worked with ExamplePay.
````

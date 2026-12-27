# Typical test item transmittal report

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
**Candidate of 1.5.0 for test procedure TP-3: `4be19c7`, on staging since 17:20**

Elena, `GET https://staging.booking.example/version` answers `4be19c7`; I have just looked. If you see anything else, stop and tell me.

It is tested against BR-14 to BR-16 and the request, in `docs/requirements.md` and `docs/api.md` of the same commit. Olga Smirnova needs the result by tomorrow, 15 December, 17:00. It goes to the tests by our release plan: the content is closed, and pipeline 5120 has passed.

**New since 1.4.2**

- #71: a booking can be moved, with the page "Move a booking". It can touch the price and the calendar file.
- #74: a moved booking keeps its price. It can touch every bill.
- #79: the slot is freed when a payment times out. It can touch two guests booking the same slot.
- An empty column more, `moved_from`, already on staging.
- Not in it: the export for hotels, #88. The milestone had it until today; it comes with 1.6.0.

**How far it is**

The unit and the integration tests passed on this commit, and every change was read by somebody else. The page "Move a booking" was corrected after its review, and nobody has clicked through it since: look there first. ExamplePay is a stand-in on staging, which answers at once; a slow answer has to be switched on, by the page "Staging" of the wiki.

**Known not to work**

- #83: the calendar file shows the old hour for a booking moved across a change of the clock. Leave it out.

**To begin**

Use the guests `test-01` to `test-14`; their password is in the vault under `booking-staging`. Load no production data; if a case lacks some, I make it up. Nothing else goes onto staging until you write here that you are done. Questions: Petr Ivanov, 555-0117, from 07:30.

> **Elena Volkova, 15 December, 07:50:** taken in, `4be19c7` is there.
>
> **Elena Volkova, 15 December, 15:10:** done, staging is free. TP-3 has passed: test report TR-31.
````

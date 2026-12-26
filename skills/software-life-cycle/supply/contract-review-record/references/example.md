# Examples of a contract review record

Follow the form of the example nearest to the work.
Leave out an element whose condition does not hold.
Replace the content with that of the agreement at hand.

The review of a customer's draft by the firm that is to do the work:

````markdown
# Can we sign the contract with Weber Hotel Software?

Halden Mobile. The draft of Weber of 2027-07-27, its points 1 to 13 with annex A, their requirements, and annex B, our offer. Before the signature on 2027-08-02.
Read by Ingrid Halden, all of it, and Tomas Lind, points 2 to 5, 7 and 10 with annex A, both on 2027-07-28.

**Yes, on the text of 2027-07-30.** Decided by Ingrid Halden on 2027-07-30. What we asked for is in it, except point 7 below.

## What it is about

An app that shows the arrivals of a hotel and checks guests in, also without a network, for Android and iOS. We design, build and test it by 5 November for 22,400 EUR, fixed, and correct faults for 12 months. The requirements A-1 to A-7 are clear, and each can be tested.

## What we asked for

Sent on 2027-07-29, talked through with Olga Smirnova by telephone and answered on 2027-07-30. On those marked * our signature depended.

| | Point of the draft | Why it matters | We proposed | Result |
|---|---|---|---|---|
| 1* | annex A: Android from version 10 | we offered 11; the way we delete data does not exist in 10 | "from version 11" | in annex A |
| 2* | 4: start on 2 August, shown every other Friday from the 13th | we are on holiday on the 2nd, and offered the 9th | the 9th, and the 20th | in point 4 |
| 3* | 5: Weber opens its test service "in time" | without it we stand still, and the delivery stays where it is | by 6 August; each day late moves our dates by a day | in point 5 |
| 4* | 7: nothing said if Weber does not answer after the delivery | the last 7,500 EUR would hang in the air | silent for 10 working days: we remind; after 5 more it is accepted | in point 7 |
| 5* | 12: we answer for any damage without a limit | a day without bookings at 30 hotels could cost more than we have | up to the price, except on purpose | in point 12 |
| 6 | 12: nothing owed if Weber stops after the first version | our offer asks for half of the first part | 3,700 EUR | in point 12 |
| 7 | 8: a fault in a component of others is ours to correct | we cannot always repair what others wrote | only as far as their makers do | **no.** Weber cannot do it either. We take it, see "Risks" |
| 8 | 8: Weber agrees to each component beforehand | about 20 of them; each would cost days | free under MIT, BSD, Apache-2.0; others are asked for | in point 8 |

**Words we have agreed on.** "Working day": Monday to Friday, without the holidays at Weber's place. "Fault": the app does not do what A-1 to A-7 say. "Delivery": everything of point 3 is there, and not only the app. Olga Smirnova confirmed this by mail on 2027-07-30.

## Can we do it?

- **The work.** 40 days by our estimate for the offer, and 6 in reserve. From 9 August to 5 November there are 13 weeks for two people. Other customers have a day a week from us at most.
- **Without a network.** Tomas Lind has built this for "Trail Log" and "Stock Round". He tried three calls on the public test page of Weber: a check-in sent twice is taken once.
- **2 seconds with 200 arrivals.** Yes on phones of the last four years, by Tomas Lind. He is not sure of the oldest with Android 11, and measures it with the first version.
- **5 working days for a correction, 2 when a desk stands still.** Yes, as each of us can build and release alone. We plan our holidays in the 12 months so that one of us is there.

## Can they?

Weber has run its service for hotels for years, and pays in three parts, each after something we have done. At most a part of 7,500 EUR is open at a time, and more than 30 days late we may stop. Petr Ivanov answered our questions on the interface within a day. Only the two hotels for September are not found yet; point 5 names 17 September.

## Does it pay?

46 days at 480 EUR are 22,080 EUR; 320 EUR are left for phones to test on. 7,400, 7,500 and 7,500 make the 22,400 EUR. The first money comes in October: until then we live on what we have, which is enough.

## Risks

| | It would cost | So |
|---|---|---|
| a component of others fails, and its maker does nothing | up to two weeks | few components, and none with a single maker for the part without a network |
| one of us falls ill; the contract forbids to give work to others | up to four weeks late; after a week Weber may end it | the code goes to Weber's repository each week; we would ask for an exception by point 11 at once |
| a requirement fails three times | the third part, and the rest of the work for nothing | A-3 first, shown by 24 September |

## What else

- **Suits us:** apps that work without a network are what we want to be known for, and point 8 lets us name this one.
- **Confidential:** point 9. We work with made-up guests only, and pass nothing on. We can keep that, also after the end.
- **Work given to others:** none, and none allowed.
- **Rights:** the code becomes Weber's with each delivery. So we put nothing into it that we need elsewhere; the queue is written anew.
- **Changes, delay, dispute, end:** settled in points 11 to 13, for both sides alike.

2027-08-02: the text signed was compared with that of 2027-07-30 word by word, and is the same. Ingrid Halden.
````

The look at an offer before it goes out:

````markdown
**May the offer to Weber go out?** Tomas Lind, 2027-07-14, on the draft of the same day. Due on the 16th, 18:00.

- Against their request: all of A-1 to A-7 answered, and A-8 priced by itself. A-6 otherwise, with the reason and what Android 10 would cost. Four pages, as asked.
- Can we: 40 days and 6 in reserve, in 13 weeks. The dates hold only with their test service by 6 August; that is in it now.
- Sums: the five parts make 22,400 EUR, below their limit of 25,000.
- Risk: a fixed price for the part without a network. We know it from two apps.
- They: 30 hotels, paid in three parts. They name who answers our questions, and until when.
- Suits us: yes. Confidential: we have learned nothing yet that is not public. Nothing goes to others.
- Terms: theirs can be lived with. Missing was what we get if they stop after the first version; half of the first part is in it now.
- "First version" could be read as finished: the offer now says A-1 to A-3.

2027-07-15, Ingrid Halden: goes out, version 1, valid until 13 August.
````

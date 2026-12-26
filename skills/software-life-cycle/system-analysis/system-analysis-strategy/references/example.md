# Typical system analysis strategy

The first example is the standing page of a small web service, the second the plan of the studies before a small device is built.
Follow the form of the one nearest to the work: when an estimate will do, then each question with the decision that hangs on it, how exact, how and by when, then what holds for all of them.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# How we find out before we decide

Booking API. Version 1, 2027-04-19, by Petr Ivanov. In force by the decision of Olga Smirnova of 2027-04-21, with the time it takes. Elena Volkova read it before.

**We measure or try only what a decision hangs on, and only where an estimate could turn it. Then we do it before the decision, and in the same way each time.**

In March the search for free rooms became slower, and it took us three weeks to look for the cause. Half a day of measuring before release 2.1.0 would have told us whether it was that release. In January a currency that had passed every test failed in production.

## Estimate or more?

Write down the estimate with its lowest and its highest value. If the decision is the same for both, it is enough. If not, look for the cheapest way that tells them apart, in this order: the report of an earlier study, the figures we collect, a calculation, a trial, a measurement under load.

## The questions that come back

| Question | Decision, and whose | How exact | How | When, and how long |
|---|---|---|---|---|
| How many requests a second does an instance carry? | when we add one; Olga Smirnova | to a tenth | load on staging, twice | each February, and before a change to the search or to the size of an instance goes out; a day |
| Does a change make the search slower? | whether it is merged; Petr Ivanov | whether 95 of 100 searches stay below 400 ms | load on staging, before and after the change, 15 minutes each | before the merge; half a day |
| How long does a migration keep the service still? | the day of the rollout; Olga Smirnova | to 5 minutes | carried out on a copy of the largest hotel | a week before the release; half a day |
| Does ExamplePay do what its description says? | how we store and show payments; Petr Ivanov | yes or no for each case | the test account, then a real payment of a small amount | before the design; 2 days |
| What does it cost to run, with more hotels? | what we agree with a hotel; Olga Smirnova | to a fifth | calculated from the price list of the platform | with the offer; an hour |

The first three come first when time is short: an error there reaches every hotel. Any other question that hangs on a decision comes with its own line in the issue, in the same columns.

We leave to an estimate how the pages look and how many hotels will come. For the first we ask receptionists, by a validation plan; the second we cannot find out.

## What we need

| | Is it there? |
|---|---|
| staging, on an instance of the size of production | yes; whoever measures books it in `#booking`, as nobody else can use it meanwhile |
| Locust with the scripts in `load/` | yes |
| a copy of the database with made-up guests, as large as production | yes; Petr Ivanov makes it anew each quarter |
| a stand-in for ExamplePay that answers as slowly as the real one | yes; its delay is taken from the last month |
| an account at ExamplePay for real payments | yes, up to 20 EUR a month |

The names of real guests are never in it.

## How we go about it

1. Whoever asks and whoever measures write down the question, the limit at which the decision turns and what they take for granted, before the first run. Whoever decides agrees to it.
2. The load is mixed as at the last Monday peak. Whoever changes the script runs it once on a version whose result is known, and gets the same to a tenth.
3. Twice, and a third time where the two differ by more than a tenth.
4. When the time in the table is over, stop and say what is known. Whoever decides says whether it is worth more.
5. The report goes to whoever decides and lies in `docs/studies/`, linked from the issue of the decision; the raw data are in `load/` under the day. For half a day of work a comment in the issue is enough.
6. Someone who did not measure reads the report before a decision rests on it that would take more than three days to undo.

A result holds for the version it was found with. Petr Ivanov looks at each release whether one has to be found anew, and the report says for which.

Petr Ivanov or Elena Volkova measures, never alone for the first time. Together it is about 12 days a year, taken off the work for the releases.

## Why this way

We weighed measuring every release under load: safe, and about 10 days more a year, mostly for releases that touch nothing of it. We weighed measuring in production: the truest, and a guest would notice. So we measure by the change, and compare with the board afterwards.

## What can mislead us

| | So |
|---|---|
| staging is not production | a week after the release we compare with the board; more than a fifth apart, and we look for the reason |
| the test account of ExamplePay checks less than the real one | nothing about payments counts as known without a real one |
| the answer comes after the decision | the issue of the decision names the day of the study |

Each January Petr Ivanov goes through the studies of the year: did each turn or confirm a decision, and what have we decided wrongly for want of one? Olga Smirnova decides on a change.
````

The studies before a device is built, kept in its project plan:

````markdown
## What we have to know before we order the parts

Lena Brandt, 2027-04-13. In force by the decision of Jonas Weber of 2027-04-14. The parts are ordered on 2027-04-30.

| | Question | If not | How, and with what | Days | By |
|---|---|---|---|---|---|
| 1 | Do cards from the dispenser open the locks of the Lindenhof? | the other maker | 20 cards on three doors, with a dispenser on loan | 1 | 2027-04-16 |
| 2 | Is a card out within 6 seconds, also at -20 degrees? | the other maker, or a heater | timed in a cold store | 1 | 2027-04-20 |
| 3 | Is the terminal ready within 5 minutes after a power cut? | another computer | the plug pulled 10 times | 1 | 2027-04-23 |

1 comes first, as 2 is of no use without it. Whether guests manage alone is not asked here: that is for the trial with 40 guests.
A yes or no is enough, but for the time in 2, which is noted. Lena Brandt does all three; Jonas Weber decides on the order by them.
````

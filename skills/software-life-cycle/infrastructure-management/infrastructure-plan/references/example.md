# Typical infrastructure plan

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# Where we build, from March 2028

Covers the build servers. In force since 26 January 2028, by the decision of Jonas Weber.

By 3 March our three teams can build in two places. Today there is only `build-1`; when its power supply burnt on 11 January, nobody could build for 30 hours. We rent the second one: a server of our own would cost 1,900 EUR, and somebody would have to drive to it. Together it is 250 EUR once and 38 EUR a month.

## Principles

1. A device of our own only where a hand has to touch it. So a rented one follows `build-1` when it gives out.
2. What stops everyone stands in two places. The exception is the repository host, which both servers need: the platform team can restore it.

We look at them again in January 2029.

## Elements

| | For | How and where | Cost | Looked after by |
|---|---|---|---|---|
| `build-2`, new | two builds at once, alone if need be | rented in South: 4 cores, 16 GB; closed to the internet | 38 EUR a month, by the price list | Marek Dahl, an hour a month by his estimate |
| `build-1`, changed | four builds at once, as today | in North; settings from the repository `build-config` | | Marek Dahl |
| power supply and disk, new | quick repair of `build-1` | cabinet in North | 250 EUR, by the offer of 14 January | Marek Dahl |

## Steps

| By | What | Who | Done when |
|---|---|---|---|
| 31 January | order the two parts | Marek Dahl | they lie in the cabinet |
| 11 February | bring the settings of `build-1` into `build-config`, with a guide | Petr Ivanov | nothing on `build-1` differs |
| 18 February | set up `build-2` from it, outside the queue | Marek Dahl | it builds the Booking API |
| 24 February | wipe it, and set it up by the guide alone | Nora Lindqvist | within 2 hours, without a question |
| 25 February | build the same tag on both | Petr Ivanov | the results are the same |
| 28 February | let it take jobs; tell the teams of the next day | Marek Dahl | it has built a change of each team |
| 29 February, 10:00 to 11:00 | switch `build-1` off; builds may wait | Marek Dahl | `build-2` has taken the next job |

A trial that fails is repeated by 2 March.

## Way back

At any step: with `build-1` running, take `build-2` out of the queue, and `build-1` builds alone, as today.
````

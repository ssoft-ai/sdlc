# Typical analysis report

The example below is the report of a measurement for the planning of a small web service.
Follow its form: the answer first, then the question, then how it was found, then what follows.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# How many requests an instance of the Booking API carries

Petr Ivanov, 2027-02-09. Asked by Olga Smirnova for the capacity plan of 2027.

**An instance carries 45 requests a second. Above that the answers become slow, as the processor is busy.** Measured on staging; right to about 3 requests a second, as long as the requests are mixed as they are now.

## Question

How many requests a second can an instance answer so that the agreement with the hotels is kept: half of the answers within 300 ms, and 99.5 % without an error? Olga Smirnova decides by it when we need a third instance. An answer right to a tenth is enough.

## How we measured

Staging ran version 2.0.0, which is in production since 2027-02-02, on an instance of the same size, with a copy of the database of 9 GB and made-up guests.
The requests were mixed as at the peak of Monday, 2027-02-01: 70 % reading bookings, 22 % searching for free rooms, 8 % booking or changing.
We raised the load with Locust 2.32 in steps of 15 minutes, the first 5 not counted, and did the whole run twice.
We did not calculate it from the load in production, since an instance there never gets above 20 requests a second.

Scripts and raw data: `load/2027-02-09/` in the repository.

## Results

Means of both runs, which differed by at most 6 %.

| Requests a second | Half answered within | Without an error | Processor |
|---|---|---|---|
| 20 | 170 ms | 100 % | 41 % |
| 30 | 185 ms | 100 % | 62 % |
| 40 | 230 ms | 99.9 % | 83 % |
| **45** | **285 ms** | **99.7 %** | **92 %** |
| 50 | 640 ms | 98.8 % | 99 % |

The database was at 17 % with 45 requests a second.
In the first run, 3 requests of the step with 30 took over 5 s. We have not found out why; it did not happen again.

## Assumptions

- The mix stays as it is. Agreed with Olga Smirnova on 2027-02-08. With 16 % bookings and changes in place of 8 %, an instance carries 38; we measured that once.
- ExamplePay answers within 200 ms, its mean in January. A stand-in with that delay took its place. Put to Olga Smirnova on 2027-02-08, not answered yet. Only bookings and changes wait for ExamplePay, so a slower answer hardly moves the half of the answers; it holds connections longer, which we have not measured.

## Before

The measurement of March 2026 gave 55. Since then the search for free rooms also looks up the prices. That may be the reason; we have not checked it.

## What follows, and what does not

- An instance that is left alone when the other fails is enough up to 45 requests a second.
- Two instances should carry twice as much. We have not measured them together.
- Nothing follows for the database at a much higher load.

## Risk

Production may carry less than staging. It would show there first: half of the answers above 250 ms with fewer than 40 requests a second on an instance.

## Recommended

Plan with 45, and measure again after a change to the search for free rooms or to the size of the instances. Olga Smirnova decides on the plan.
````

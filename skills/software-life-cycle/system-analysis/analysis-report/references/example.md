# Typical analysis report

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# How many requests a second does an instance of the Booking API carry?

Petr Ivanov, 9 February 2027, for Olga Smirnova.

**45 a second, right to about 3. At 50 the answers become slow, with the processor at 99 %.** Measured on staging. I recommend planning with 42, and a third instance before the peak passes that, as an instance has to carry it alone when the other fails.

## The question

Olga Smirnova decides by it when we need a third instance. An instance carries a load as long as it keeps what we have agreed with the hotels: half of the answers within 300 ms, and 99.5 % without an error. An answer right to a tenth is enough.

## How it was found

Staging ran 2.0.0, the version in production, on an instance of the same size, with a database of 9 GB and made-up guests. The requests were mixed as at the peak of 1 February: 70 % read bookings, 22 % search for rooms, 8 % book or change. A stand-in for ExamplePay answered after 200 ms, its mean in January.

The load rose in steps of 15 minutes, the first 5 minutes of each not counted; the whole was run twice. Two instances together were not measured. Scripts and raw data: `load/2027-02-09/`.

## Results

Means of the two runs, which differed by 6 % at the most.

| Requests a second | Half answered within | 99 of 100 within | Without an error | Processor |
|---|---|---|---|---|
| 30 | 185 ms | 0.9 s | 100 % | 62 % |
| 40 | 230 ms | 1.3 s | 99.9 % | 83 % |
| **45** | **285 ms** | **1.9 s** | **99.7 %** | **92 %** |
| 50 | 640 ms | 6.2 s | 98.8 % | 99 % |

In the first run 3 requests of the step with 30 took over 5 s. We do not know why; the second had none.

In March 2026 an instance carried 55. Since then the search for rooms also looks up prices; whether that is the reason was not tried.

## When it no longer holds

Olga Smirnova agreed to the mix on 8 February; on ExamplePay she has not answered yet.

| If | Then |
|---|---|
| 16 % book or change, not 8 % | 38 a second, measured once |
| ExamplePay answers more slowly | bookings wait longer; how many requests are then carried was not measured |
| the search for rooms or the size of the instances changes | measure again |
| production is slower than staging | it shows there first: half of the answers take over 250 ms below 40 a second |
````

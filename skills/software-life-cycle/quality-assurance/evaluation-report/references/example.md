# Typical evaluation report

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# The packages of the Booking API against our rules

`main` at commit `7d20e5b`, against the page "Packages we use", version 4. Evaluated by Elena Volkova on 14 January 2027, for Olga Smirnova; until finding 1 is closed, nobody but her and Petr Ivanov gets it.

**Release 2.0.0 should wait until finding 1 is corrected.** Of the six rules three are met, two are not, and one is met as far as we looked.

## Results

| Rule | | Rests on |
|---|---|---|
| D1 Each package has a fixed version | met | all 43 |
| D2 None has a known vulnerability of high severity | **not met** | all 43; one has |
| D3 Somebody follows each package we use directly | **not met** | the 17 we name; for three nobody does |
| D4 Each licence is on our list | met | all 43 |
| D5 A package not used is removed | met | the same 17 |
| D6 An update is a change of its own | met in the sample | the last 30 of 118 changes |

## Findings

**1. The library `pixelread` 2.3.1 can be stopped by a prepared picture** (D2). `requirements.txt:31`, #94. Whoever works at a hotel can upload pictures, guests cannot; one such picture stops the booking for all hotels until somebody starts the service again.
Proposed: 2.3.4, which corrects it.
*Olga Smirnova, 15 January: accepted, Petr Ivanov does it by 20 January. Open until a nightly run no longer reports it.*

**2. Nobody follows `icalwriter`, `pdfkit-lite` and `slotmath`** (D3). `docs/packages.md:14`, `:22`, `:31`: the person named there left in December. A warning about them would reach nobody.
Proposed: a name for each.
*Olga Smirnova, 15 January: accepted. Closed on 19 January: she follows them herself, and the page says so.*

## Limits

`depscan` 3.2 compared the lock file and the image with the vulnerabilities published up to 13 January; it knows no others. What it reported on `pixelread` was opened and tried on staging. D1, D3, D4 and D5 were read by hand. The 88 older changes may break D6.
````

# Typical evaluation report

The example below is the report of an evaluation of a small web service against its own rules on dependencies.
Follow its form: the conclusion first, then the result for each criterion, then the findings by their effect with the places they can be seen at.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

````markdown
# Dependencies of the Booking API against our rules

Evaluated by Elena Volkova on 2027-01-14, `main` at commit `7d20e5b`, against the page "Packages we use", version 4.
Issued on 2027-01-15 to Olga Smirnova, who asked for it before release 2.0.0.

**Two of the six rules are not met, and one is met in the changes looked at. A package with a known vulnerability is in the image, and three packages have no one who looks after them.**

## Results

| Rule | Result |
|---|---|
| D1. Each package stands in the lock file with a fixed version | met, all 43 |
| D2. No package has a known vulnerability of high severity | **not met**, 1 |
| D3. Each package used directly has someone in the team who follows it | **not met**, 3 of 17 |
| D4. The licence of each package is on our list | met, all 43 |
| D5. A package not used is removed | met |
| D6. An update of a package is a change of its own | met in the 30 changes looked at |

## Findings

1. **D2: the image library `pixelread` 2.3.1 has a known vulnerability** (#94, confidential). `requirements.txt:31`; the report of the nightly run 5402. A prepared picture can stop the service. Hotels upload pictures, guests do not. 2.3.4 corrects it.
2. **D3: no one in the team follows `icalwriter`, `pdfkit-lite` and `slotmath`.** `docs/packages.md:14`, `:22` and `:31`. The person named left in December. A notice about them reaches no one.

## How

The lock file and the image were read by the tool `depscan` 3.2, its output is in the issue. D3 and D5 were read by hand. For D6 the last 30 changes of the lock file were looked at, out of 118.

## Limits

`depscan` knows only the vulnerabilities published until 2027-01-13.
The older changes may break D6.

## Could be better

Rule D4 is checked by hand once a quarter. `depscan` can check it at each push.

## Proposed

Raise `pixelread` to 2.3.4 before 2.0.0, and name someone for the three packages by 2027-01-22.

## Answer and state

| Finding | Answer of Olga Smirnova, 2027-01-15 | Closed by | State on 2027-01-19 |
|---|---|---|---|
| 1 | accepted, into 2.0.0, Petr Ivanov | the nightly run without the entry | closed, run 5411 |
| 2 | accepted, by 2027-01-22, Olga Smirnova | the names in `docs/packages.md` | open |
````

# A typical decision record

The example below is the record of a decision on a library, kept as a file of its own beside the code.
Follow its form: a table of fields for the identification, the state, the decision maker and the earlier decision, a heading per other element of Content in its order, an element whose condition does not hold kept with the reason.
Replace the content with that of the decision at hand.

````markdown
# DR-12: Library for generating PDF invoices

| Field | Value |
|---|---|
| Identifier | DR-12 |
| State | Accepted |
| Decision maker | the product owner, on 2026-11-20 |
| Earlier decision | DR-4, superseded by this record |

## Circumstances

Problem: an invoice of 200 lines takes up to 40 s to render with the reporting library DR-4 selected, and the licence of that library ends in March 2027.
Category: technical, reversible within a release.

Resolution: not yet reported; the render times are tracked for a month after the change is in use.

## Criteria

| Criterion | Obtained by | Acceptable values | Desired value | Weight |
|---|---|---|---|---|
| Time to render an invoice of 200 lines | measuring | at most 5 s | at most 1 s | 0.35 |
| Licence | reading the licence | open source, permissive | MIT, BSD or Apache-2.0 | 0.25 |
| Fidelity to the print template | comparing prints of a trial with the template | every field in its place | the same as the print template | 0.25 |
| Effort to migrate | an estimate from the trial | at most 10 person-days | at most 5 person-days | 0.15 |

## Comparison

An alternative with a value that is not acceptable is out.
For the others, a desired value counts 1, a value at the limit of the acceptable ones 0, a value between them in proportion; the score is the sum of these, each times its weight.

## Alternatives

| Alternative | Render time | Licence | Fidelity | Effort | Evaluation |
|---|---|---|---|---|---|
| A. HTML template rendered by WeasyPrint | 0.8 s, measured | BSD | the same as the template, trial on 3 templates | 6 person-days, estimate | every value acceptable; weighted score 0.97 |
| B. ReportLab, layout written in code | 0.3 s, measured | BSD | every field in place, layout differs, trial on 1 template | 12 person-days, estimate | effort beyond its acceptable value |
| C. Keep the reporting library and renew its licence | 40 s, measured | commercial | the same as the template, in use today | none | render time and licence beyond their acceptable values |

## Recommendation

A: the only alternative within every acceptable value.

## Decision

Generate invoices from the HTML template with WeasyPrint, and remove the reporting library once no invoice uses it.

## Rationale

A meets every acceptable value and reaches the desired render time, licence and fidelity; only its effort lies a day above the desired one. B would cost more than the effort the release allows, and C keeps the render time that raised the decision.
The product owner selected the alternative recommended.

## Assumptions

- The effort of A, 6 person-days, is an estimate from a trial on 3 invoice templates.
- The effort of B, 12 person-days, is an estimate from rewriting the layout of 1 invoice template in code, which took 2 person-days.
- The invoices stay below 5,000 a day, the load the render times were measured under; the current volume, measured over the last quarter, is 3,200 a day.

## Unresolved actions

| Action | State |
|---|---|
| Change request CR-31 to the project plan: 6 person-days in the next iteration | resolved: approved 2026-11-24 |
| Remove the reporting library and its licence key | open |
| Track the render times for a month in use, and record the resolution under Circumstances | open |
````

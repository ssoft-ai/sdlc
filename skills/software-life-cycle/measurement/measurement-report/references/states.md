# States of the report

## States

A page or a store that takes in new values by itself is issued when it is first given to its readers, and stays issued while it is kept up.

```mermaid
stateDiagram-v2
    [*] --> Collecting: Begin
    Collecting --> Draft: Evaluate
    Draft --> Collecting: Measure again
    Draft --> Issued: Issue
    Issued --> Issued: Correct
    Issued --> Withdrawn: Withdraw
    Issued --> Ended: End
    Collecting --> Dropped: Drop
    Draft --> Dropped: Drop
    Issued --> [*]
    Withdrawn --> [*]
    Ended --> [*]
    Dropped --> [*]
```

| State | The report |
|---|---|
| Collecting | takes in the values, and nothing is concluded from them yet |
| Draft | is being evaluated and written |
| Issued | is with its readers, who may decide by it |
| Withdrawn | holds values that are wrong and cannot be put right, and is kept with a word on that |
| Ended | takes in no more values, and is kept for comparison as long as the report says |
| Dropped | was given up, as nobody needs the values any more |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the agent, or the tool that collects | the measurement plan says so, or a value is asked for | the measure, the object and the period settled, and the first value taken |
| Evaluate | the agent | the period is over, or there are values enough to answer | the values checked, compared and read, and the gaps named |
| Measure again | the agent | the check shows that values are wrong, or that they are too few to answer | what was wrong corrected in the collection, and the values that are left out named with the reason |
| Issue | the agent | the draft passes the checks of `SKILL.md` | the report with those who asked and with those who act on a limit that was passed, in time for the decision |
| Correct | the agent | a value or its reading is found wrong and can be put right | the correction noted, the other reports looked at for the same error, and those who have used the value told what it changes |
| Withdraw | the agent | the values are found wrong and cannot be put right | the reason on the report, and those who have used the values told not to rely on them |
| End | the agent, on the decision that ends the collection | the collection ends, or another measure takes its place | the day and the reason recorded, and its readers told |
| Drop | whoever asked for the values; the agent, who records it | the question no longer matters | the reason recorded, and what was collected kept or deleted |

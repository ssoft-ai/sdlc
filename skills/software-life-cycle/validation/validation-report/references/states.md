# States of the report

## States

A trial of a later version takes a report of its own.

```mermaid
stateDiagram-v2
    [*] --> Draft: Prepare
    Draft --> Issued: Issue
    Issued --> Decided: Decide
    Issued --> Corrected: Correct
    Corrected --> Corrected: Correct
    Corrected --> Decided: Decide
    Decided --> Corrected: Correct
    Issued --> [*]
    Corrected --> [*]
    Decided --> [*]
```

| State | The report |
|---|---|
| Draft | is being formed from the results |
| Issued | was given to its receivers |
| Corrected | was found wrong after its issue and given to its receivers anew |
| Decided | holds the decision of the party its result was presented to |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent | a validation ends or is stopped, or its results so far are asked for | a draft holding what is known for each part of the form |
| Issue | the agent | the draft passes the checks of `SKILL.md` | the report given to those the plan names or who asked for it |
| Decide | the party the result was presented to; the agent, who records the decision | the party accepts the result or refuses it | the decision recorded in the report, with who gave it and when |
| Correct | the agent | an issued report is found wrong | the corrected report, passing the checks of `SKILL.md`, given with what was wrong to those the first one reached |

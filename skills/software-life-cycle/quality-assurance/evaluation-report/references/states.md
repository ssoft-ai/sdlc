# States of the report

## States

An evaluation of a later version takes a report of its own.

```mermaid
stateDiagram-v2
    [*] --> Draft: Prepare
    Draft --> Issued: Issue
    Issued --> Issued: Update
    Issued --> Corrected: Correct
    Corrected --> Corrected: Correct
    Corrected --> Corrected: Update
    Issued --> Closed: Close
    Corrected --> Closed: Close
    Issued --> [*]
    Corrected --> [*]
    Closed --> [*]
```

| State | The report |
|---|---|
| Draft | is being formed from the evidence |
| Issued | was given to its receivers |
| Corrected | was found wrong after its issue and given to its receivers anew |
| Closed | has each finding that was to be followed closed |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent | an evaluation ends or is stopped, or its results so far are asked for | a draft holding what the form of `SKILL.md` asks for |
| Issue | the agent | the draft passes the checks of `SKILL.md` | the report given to those who asked for it and, for an audit, to the audited party |
| Correct | the agent | an issued report is found wrong | the corrected report, passing the checks of `SKILL.md`, given with what was wrong to those the first one reached |
| Update | the agent | a finding is answered or its state changes | the answer or the state recorded with its date, and nothing else changed |
| Close | the agent | the last finding followed is closed by what was agreed for it | the state of each finding recorded, and the receivers informed |

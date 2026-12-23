# States of the report

## States

A report holds the results for the state it names.
A verification of a later state takes a report of its own.

```mermaid
stateDiagram-v2
    [*] --> Draft: Prepare
    Draft --> Issued: Issue
    Issued --> Corrected: Correct
    Corrected --> Corrected: Correct
    Issued --> [*]
    Corrected --> [*]
```

| State | The report |
|---|---|
| Draft | is being formed from the results |
| Issued | was given to its receivers |
| Corrected | was found wrong after its issue and given to its receivers anew |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent, or the tool that produces the report | verification ends or is stopped, or its results so far are asked for | a draft holding what is known for each part of the form |
| Issue | the agent, or the tool that produces the report | the draft passes the checks of `SKILL.md` | the report given to those the plan names or who asked for it |
| Correct | the agent | an issued report is found wrong, such as in a result or in its conclusion | the corrected report, passing the checks of `SKILL.md`, given with what was wrong, and with what they have to do because of it, to those the first one reached |

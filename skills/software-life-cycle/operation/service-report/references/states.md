# States of the report

## States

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
| Draft | is being formed from the measurements of the period |
| Issued | was given to its receivers |
| Corrected | was found wrong after its issue and given to its receivers anew |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent | an occasion comes for which the agreement or the project sets a report, such as the end of a period or a major event, or the report is asked for | a draft holding what is known for each part of the form |
| Issue | the agent; the party that approves the report, where an approval is required | the draft passes the checks of `SKILL.md` | the report given to its receivers |
| Correct | the agent | an issued report is found wrong | the corrected report, passing the checks of `SKILL.md`, given with what was wrong to those the first one reached |

# States of the report

## States

A report holds the configuration as of its date.
A later state takes a report of its own.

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
| Draft | is being drawn from the configuration |
| Issued | was given to its receivers |
| Corrected | was found wrong after its issue and given to its receivers anew |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent, or the tool that produces the report | the state of the configuration is needed, such as for a question, a release, an audit or a date set | a draft holding the parts of the form the question needs |
| Issue | the agent, or the tool that produces the report | the draft passes the checks of `SKILL.md` | the report given to those who asked for it or are named for it |
| Correct | the agent | an issued report is found not to hold the configuration as it was at its date | the corrected report, passing the checks of `SKILL.md`, given with what was wrong to those the first one reached |

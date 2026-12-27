# States of the report

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Prepare
    Draft --> Issued: Issue
    Issued --> Issued: Record a decision
    Issued --> Corrected: Correct
    Corrected --> Corrected: Correct
    Corrected --> Corrected: Record a decision
    Issued --> [*]
    Corrected --> [*]
```

| State | The report |
|---|---|
| Draft | is being formed from the data |
| Issued | was given to its readers |
| Corrected | was found wrong after its issue and given to its readers anew |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent | an improvement has run its time, a point of review is reached, or an analysis is asked for | a draft in the form of `SKILL.md` |
| Issue | the agent | the draft passes the checks of `SKILL.md` | the report given to the party that sets the project rules and to those whose work it is about, or an answer to whoever asked |
| Record a decision | the agent | something is decided on the report | the decision recorded, and nothing else changed |
| Correct | the agent | an issued report is found wrong | the corrected report, passing the checks of `SKILL.md`, given with what was wrong to those the first one reached |

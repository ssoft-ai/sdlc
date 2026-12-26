# States of the report

## States

Each report has its own point in time; the next one does not change it.

```mermaid
stateDiagram-v2
    [*] --> Draft: Prepare
    Draft --> Issued: Issue
    Draft --> Dropped: Drop
    Issued --> Issued: Correct
    Issued --> Past: Follow
    Past --> Past: Correct
    Dropped --> [*]
    Issued --> [*]
    Past --> [*]
```

| State | The report |
|---|---|
| Draft | is being formed, and its numbers may still change |
| Issued | is with its readers, and tells the state they go by |
| Dropped | was given up, as nobody needs it any more, or its day has passed |
| Past | has been followed by a report of a later day, and is kept for comparison |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent | the time set for a report has come, or the state of the problems is asked for | a draft with every number taken at the same point in time |
| Issue | the agent | the draft passes the checks of `SKILL.md` | the report with its readers, and each decision asked for put to the one who takes it |
| Drop | the agent | the report is no longer wanted, or a later day is asked for before it is issued | the reason told to whoever waits for it |
| Correct | the agent | an issued report is found wrong, not merely overtaken | the corrected report, with what was wrong, given to those who had the first one |
| Follow | the agent | the report of a later day is issued | the numbers of the earlier one carried into the trend of the later one, and each decision still open taken over |

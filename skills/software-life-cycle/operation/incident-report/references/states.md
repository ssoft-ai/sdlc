# States of the report

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Open
    Open --> Open: Update
    Open --> Issued: Issue
    Issued --> Issued: Update
    Issued --> Issued: Correct
    Issued --> Closed: Close
    Closed --> Closed: Correct
    Closed --> [*]
```

| State | The report |
|---|---|
| Open | is written while the incident goes on or is looked into |
| Issued | was given to its readers with what is known of the cause |
| Closed | has each of its actions done or passed on, and is kept as a record |

## Transitions

Move the report between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Open | the agent | an operational incident or an opportunity arises, a past one is to be recorded, or several are to be looked at together | what happened, for whom and since when written, or which incidents are looked at |
| Update | the agent | something is found or done about the incident or one of its actions | the time and the fact added, and those informed who are to be told |
| Issue | the agent; the party that approves it, where an approval is required | the incident is over and the report passes the checks of `SKILL.md` | the report given to its readers, and each action passed to those who do it |
| Correct | the agent | an issued or closed report is found wrong or incomplete | the correction with its date, given with what was wrong to those the earlier one reached |
| Close | the agent | no action is open: each is done, dropped with a reason or carried on in a problem report | the closing and the state of each action recorded, each with its date |

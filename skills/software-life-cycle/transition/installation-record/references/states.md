# States of the record

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Open
    Open --> Closed: Close
    Closed --> Closed: Correct
    Closed --> [*]
```

| State | The record |
|---|---|
| Open | is written while the installation goes on |
| Closed | holds the result, and is changed only by a correction |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Open | the agent, or the tool that installs | the installation begins, or one already done is to be recorded | the version, the place and the time of the beginning written |
| Close | the agent, or the tool that installs | the installation has ended, whatever its result | each part of the form that has something to hold, and those informed whom the plan or the project names |
| Correct | the agent | the record is found wrong | the correction with its date and its reason, the earlier text retrievable, and those informed who relied on what was wrong |

# States of the record

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Open
    Open --> Concluded: Conclude
    Open --> Dropped: Drop
    Concluded --> Concluded: Correct
    Concluded --> [*]
    Dropped --> [*]
```

| State | The record |
|---|---|
| Open | is being filled while the checks go on, and accepts nothing |
| Concluded | holds the decision, and is changed only by a correction that shows |
| Dropped | has no decision, since what was to be accepted was taken back or given up, and is kept with the reason |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Open | the agent | something arrives that is to be accepted | the thing, its version, its source and the basis entered |
| Conclude | whoever decides on the acceptance; the agent, who enters the decision | each criterion has a result | the outcome, the decision and what follows entered, and the other side told where it has to know |
| Drop | the agent, on the word of whoever would decide | what was to be accepted is taken back or given up | the reason entered |
| Correct | the agent, with the consent of whoever decided | an entry is found wrong | the correction entered beside the entry; a changed outcome is a new decision |

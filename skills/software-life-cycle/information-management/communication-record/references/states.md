# States of the record

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Record
    [*] --> Closed: Record
    Open --> Open: Add
    Open --> Closed: Close
    Closed --> Open: Reopen
    Open --> Open: Correct
    Closed --> Closed: Correct
    Closed --> Disposed: Dispose
    Disposed --> [*]
    Disposed: Disposed of
```

| State | The record |
|---|---|
| Open | holds something that is still waited for, such as an answer, a delivery or what was promised |
| Closed | waits for nothing, and is kept as evidence |
| Disposed of | is no longer kept, as its time is over |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Record | the agent, or whoever took part | something was said or sent that someone will rely on, or that a plan or an agreement wants to be recorded | what the form of `SKILL.md` asks for, in the place the project names; open where something is waited for, otherwise closed |
| Add | the agent | an answer comes, a message comes back, or what was sent goes to another receiver | what came, with its day, and what is still waited for |
| Close | the agent | nothing is waited for any more, or the one who decides on the matter gives up waiting | the last answer or the reason, with its day, and what was promised passed to where it is followed |
| Reopen | the agent | a side comes back to the matter | what came, with its day |
| Correct | the agent, on the word of a party | a party says that the record does not tell what was said | the correction with the former words still readable, or, where the parties differ, both versions |
| Dispose | the agent, by the time set for the kind of record | the time is over, and nothing is open that rests on the record | the record and its copies removed |

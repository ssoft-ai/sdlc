# States of the record

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Begin
    Open --> Complete: Complete
    Open --> Dropped: Drop
    Complete --> Complete: Correct
    Complete --> Invalid: Invalidate
    Complete --> Disposed: Dispose
    Invalid --> Disposed: Dispose
    Dropped --> [*]
    Disposed --> [*]
    Disposed: Disposed of
```

| State | The record |
|---|---|
| Open | is made ready, or being made while the activity goes on, and proves nothing yet |
| Complete | holds the result, and can be relied on |
| Dropped | was not completed, as the activity did not take place |
| Invalid | turned out not to show what it says, such as where the tool was set up wrongly, and is kept with the reason |
| Disposed of | is no longer kept, as its time is over |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | whoever carries out the activity, or the tool that does | the activity is due or begins | what is checked and the criteria noted, and the time once it begins |
| Complete | whoever carried out the activity, or the tool that did | the activity ends or is broken off | what is known for each part of the form, in the place the quality plan names, and each criterion not met passed on |
| Drop | the agent | the activity did not take place | the reason noted where the activity was due, and the one who relies on it told |
| Correct | whoever made the entry; the agent, on their word | an entry is found wrong, and the evidence shows what is right | the correction with the former entry still readable |
| Invalidate | the agent, on the word of whoever answers for the activity | the evidence turns out not to show the result | the reason recorded, those who relied on the record told, and the activity repeated or its absence accepted by the one who decides on it |
| Dispose | the agent, by the time set for the kind of record | the time it has to be kept is over, and no open question rests on it | the record and its copies removed |

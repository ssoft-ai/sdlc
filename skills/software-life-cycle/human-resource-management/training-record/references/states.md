# States of the record

## States

```mermaid
stateDiagram-v2
    [*] --> Kept: Open
    Kept --> Kept: Enter
    Kept --> Kept: Correct
    Kept --> Closed: Close
    Closed --> Kept: Reopen
    Closed --> [*]: Delete
```

| State | The record |
|---|---|
| Kept | is brought up to date with each training, and is what staffing goes by |
| Closed | is no longer brought up to date, as the person has left, and is kept as long as the organization has set |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Open | the agent, on the word of whoever keeps the records | someone takes on a role, or their skills are to be known | the person, the skills known and who may read the record entered, and the person told |
| Enter | the agent, or whoever keeps the records | a training is asked for or completed, a request for one is decided, a skill is shown or lost, or a certificate is issued or runs out | the entry made with its date and, for a training, a skill or a certificate, with what shows it |
| Correct | the agent, on the word of whoever keeps the records | an entry is found wrong, such as by the person | the entry corrected, with the reason and the date beside it |
| Close | whoever keeps the records | the person leaves | the date of closing and the end of keeping entered |
| Reopen | whoever keeps the records | the person comes back before the record is deleted | the person told, and the skills looked at anew |
| Delete | whoever keeps the records | the time of keeping has ended, or the organization decides so | the record gone, copies and views of it included |

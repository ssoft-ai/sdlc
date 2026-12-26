# States of the record

## States

```mermaid
stateDiagram-v2
    [*] --> Prepared: Open
    Prepared --> Active: Begin
    Prepared --> [*]: Give up
    Active --> Active: Change
    Active --> Active: Correct
    Active --> Active: Clear
    Active --> Closed: Close
    Closed --> Closed: Correct
    Closed --> Closed: Clear
    Closed --> Active: Reopen
    Closed --> [*]: Delete
```

| State | The record |
|---|---|
| Prepared | holds what is needed before the first day of someone who has agreed to come |
| Active | is what staffing, pay and access go by |
| Closed | takes no new assignment, as the person has left, and is kept as long as the organization has set |

## Transitions

Move the record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Open | the agent, on the word of whoever keeps the records | someone has agreed to work for the organization | the person, the terms and the readers entered, and what has to be ready on the first day passed to those who provide it |
| Begin | the agent, or whoever keeps the records | the person begins | the first assignment entered, what they were told and given entered, and the record shown to the person |
| Give up | whoever keeps the records | the person does not come | the record deleted, and what was prepared taken back |
| Change | the agent, on the word of whoever decides on it | an assignment, the terms or data of the person change | the entry made with its date, the former assignment ended with its handover, and those who staff or lead the person told what concerns them |
| Correct | the agent, on the word of whoever keeps the records | an entry is found wrong, such as by the person | the entry corrected with the date, and those told who acted on the wrong one |
| Clear | whoever keeps the records | the time of keeping of a part has ended, or its purpose has gone | the part removed, copies and views of it included |
| Close | whoever keeps the records | the person has left | the last day entered, each assignment ended, each access and thing back, nothing left open without someone who has it, and the end of keeping entered for each part |
| Reopen | whoever keeps the records | the person comes back before the record is deleted | the terms, the data and the readers looked at anew with the person |
| Delete | whoever keeps the records | the time of keeping has ended for the last part | the record gone, copies and views of it included |

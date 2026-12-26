# States of the record

## States

The states are those of a piece of servicing.
The record itself is kept as long as there is something to service, and an entry as long as the element is in use or someone may ask for it.

```mermaid
stateDiagram-v2
    [*] --> Planned: Plan
    [*] --> InWork: Begin
    [*] --> Done: Enter afterwards
    Planned --> InWork: Begin
    Planned --> Planned: Put off
    Planned --> Overdue: Miss
    Overdue --> InWork: Begin
    Overdue --> Planned: Put off
    InWork --> Done: Finish
    InWork --> Planned: Break off
    Done --> Done: Correct
    Planned --> Dropped: Drop
    Overdue --> Dropped: Drop
    Done --> [*]
    Dropped --> [*]
    InWork: In work
```

| State | The piece of servicing |
|---|---|
| Planned | is to be done on a day or at a mark that has not come yet |
| Overdue | was not done when it was due, and nobody has agreed to that |
| In work | is being done, and the element may be out of use |
| Done | is finished, and its entry shows what was found and changed |
| Dropped | is no longer to be done, and is kept with the reason |

## Transitions

Move a piece of servicing between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Plan | the agent, for whoever looks after the element | an element comes into use, a check calls for work, or the last round of a recurring work is done | what, when and by whom entered, where that person sees it in time |
| Begin | whoever does the work | the day or the mark has come, or the element is out of order | the day and the reason noted, and those affected told |
| Finish | whoever did the work; the agent, who completes the entry | the element works again, shown by a trial | the work done entered, those affected told, the next round planned where there is one, and each part used taken off the list of spare parts |
| Break off | whoever does the work | the work cannot be ended as planned, such as for want of a part | the element left in a state in which it can do no harm, what is missing and the new day entered, and those who wait for it told how they go on |
| Put off | whoever answers for the element; the agent, who records it | the day does not suit, or the work was missed | the new day with the reason, and what is done until then where the element could fail |
| Miss | the agent | the day has passed without the work and without a word | the one who was to do it asked, and where they are gone or silent, whoever answers for the infrastructure |
| Enter afterwards | the agent, on the word of whoever did it | work was done and not written down | what is known entered, and what is not known marked |
| Correct | the agent, on the word of whoever did the work | an entry proves wrong | the correction with the former entry still readable |
| Drop | whoever answers for the element; the agent, who records it | the element is withdrawn, or the work serves nothing any more | the reason recorded, and the spare parts kept for it given to another use |

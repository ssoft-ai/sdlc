# States of the register

## States

The states are those of an action. The register itself is kept as long as the project has something to put into it.

```mermaid
stateDiagram-v2
    [*] --> Open: Enter
    Open --> UnderWay: Take up
    Open --> Done: Carry out
    UnderWay --> Done: Carry out
    Open --> Open: Move
    UnderWay --> UnderWay: Move
    Open --> Dropped: Drop
    UnderWay --> Dropped: Drop
    Done --> Closed: Confirm
    Done --> Open: Reopen
    Closed --> Open: Reopen
    Dropped --> [*]
    Closed --> [*]
    UnderWay: Under way
```

| State | The action |
|---|---|
| Open | is agreed, and nobody works on it yet |
| Under way | is being carried out |
| Done | is carried out, and it is not known yet whether it helps |
| Closed | has been found to help |
| Dropped | is not carried out, and stays in the register with the reason |

## Transitions

Move an action between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Enter | the agent, once the action is agreed | the analysis of a problem, a finding, a review or a risk calls for an action | the action in the register with each element known on that day, and its owner told |
| Take up | the owner | the work on it begins | the state changed |
| Move | whoever decides on the work, on the word of the owner | the day it is due cannot be kept | the new day with the reason, and the one who relies on the action told |
| Carry out | the owner | the action is carried out | the day it was done, and the reference to what shows it, such as a change or a page |
| Confirm | whoever the action names for the look | the day of the later look has come | what was found, showing that the problem did not come back or that its cause is gone, or, for a repair, that the problem is gone; and the problem report told where it waits for it |
| Reopen | the agent | the later look shows that the action has not helped, or the problem comes back from the same cause | what was seen, the cause looked at anew, and another action or a changed one with its day |
| Drop | whoever decides on the work; the agent, who records the decision | the action is no longer worth its cost, or its problem is gone | the reason and the decision recorded, and those who waited for the action told |

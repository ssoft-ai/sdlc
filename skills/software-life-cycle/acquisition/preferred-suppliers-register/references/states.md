# States of the register

## States

The states below belong to an entry, not to the register, which is kept as long as the project buys anything.

```mermaid
stateDiagram-v2
    [*] --> Potential: Enter
    Potential --> Approved: Approve
    Potential --> Removed: Remove
    Approved --> Approved: Confirm
    Approved --> OnHold: Put on hold
    OnHold --> Approved: Take back
    OnHold --> Removed: Remove
    Approved --> Removed: Remove
    Removed --> Potential: Consider again
    Removed --> [*]
    OnHold: On hold
```

| State | The entry |
|---|---|
| Potential | names a supplier that could be asked and has not yet shown that it can |
| Approved | names a supplier one may order from, within the limits given |
| On hold | names a supplier from whom nothing new is ordered until a matter is settled |
| Removed | names a supplier no longer asked, and is kept with the reason |

## Transitions

Move an entry of the register between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Enter | the agent, or whoever has found the supplier | a supplier could do something the project needs, or has made an offer | what it could provide and where that is known from entered |
| Approve | whoever the procedure names; the agent, who records the decision | the qualification was looked at by the criteria and meets them | the decision, its grounds, the limits and the next look recorded |
| Confirm | whoever keeps the register, with those who work with the supplier | the time for the next look has come, or a piece of work has ended | the history, the qualification and the agreement brought up to date, with the date |
| Put on hold | whoever the procedure names; the agent, who records the decision | the supplier has missed what was agreed, or its qualification has run out | the reason and what has to happen recorded, and those told who order from it |
| Take back | whoever the procedure names; the agent, who records the decision | what had to happen has happened, and was looked at | the evidence and the decision recorded |
| Remove | whoever the procedure names; the agent, who records the decision | the supplier has failed, has given up what it provided, or is no longer wanted | the reason recorded, the entry kept, the work under way with it settled, and those told who order from it |
| Consider again | whoever keeps the register | the reason of the removal no longer holds | the new facts entered beside the former reason |

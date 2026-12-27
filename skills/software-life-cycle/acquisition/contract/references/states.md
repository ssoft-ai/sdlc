# States of the contract

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Conclude
    InForce --> InForce: Change
    Draft --> Dropped: Drop
    InForce --> Closed: Close
    InForce --> Terminated: Terminate
    Dropped --> [*]
    Closed --> [*]
    Terminated --> [*]
    InForce: In force
```

| State | The contract |
|---|---|
| Draft | is being formed or negotiated, and binds no one |
| In force | binds both sides |
| Dropped | was not concluded, and is kept with the reason |
| Closed | has been carried out by both sides, with no point open |
| Terminated | was ended before it was carried out, and what remains to be done is settled |

## Transitions

Move the contract between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, for the side it works for | the parties want to agree on a product or a service | a draft with the points not agreed yet marked |
| Conclude | the persons authorized by each side | the draft passes the checks of `SKILL.md` and both sides accept it | the acceptance of both recorded, such as by the signatures, and those told who have to carry it out |
| Change | both sides, by the way the contract sets | something agreed has to change | the change accepted by both and recorded with the contract, and its date |
| Drop | the agent, on the word of the side it works for | a side no longer wants the agreement | the reason recorded, and the other side told |
| Close | the agent, on the decision of the side it works for | what each side owed is done and no point is open | the agreement closure record closed, and the other side told |
| Terminate | the side that has the right to, or both | a reason the contract names has come, or both want it | the end declared in the form the contract sets, and what is still owed, returned or handed over listed |

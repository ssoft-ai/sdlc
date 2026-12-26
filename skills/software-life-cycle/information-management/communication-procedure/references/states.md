# States of the procedure

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    Draft --> Dropped: Drop
    InForce --> InForce: Revise
    InForce --> InForce: Bring contacts up to date
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The procedure |
|---|---|
| Draft | is being formed, and the parties go on as before |
| In force | is what the parties go by and can rely on |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer holds, and is kept without the addresses of those concerned |

## Transitions

Move the procedure between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a procedure is asked for, or the user agrees to form one where news has reached someone too late or not at all | a draft that begins from how the parties hear from each other today |
| Put in force | the party that decides on the project's rules; the agent, who records the decision | the draft passes the checks of `SKILL.md`, and each party with a duty in it has agreed | the decision recorded, and each party told what it will hear, when, and where to turn |
| Revise | the party that decides on the project's rules; the agent, who records the decision | something reached someone too late, too often or not at all, or a party, a means or a promise to those outside has changed | the change recorded with its reason and the decision, the earlier text retrievable, and the parties it concerns told by the way they have used so far |
| Bring contacts up to date | whoever keeps the contacts, or the agent on their word | someone joins, leaves or changes an address, a message comes back, or the time to look through the lists has come | the lists right in every place that holds them, and the access of someone who has left withdrawn |
| Drop | the agent, on the decision that drops it | the procedure is no longer wanted | the reason recorded |
| End | the agent, on the decision that ends it | the project ends, or another procedure takes the place of this one | the parties told to whom they turn from now on, and the lists of addresses passed on or deleted |

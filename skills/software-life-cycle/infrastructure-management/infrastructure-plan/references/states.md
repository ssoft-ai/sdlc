# States of the plan

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Draft: Ask again
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    InForce --> Completed: Complete
    InForce --> Stopped: Stop
    Draft --> Dropped: Drop
    Completed --> [*]
    Stopped --> [*]
    Dropped --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and nothing is bought, moved or switched off by it |
| In force | is what the elements are set up and developed by |
| Completed | has nothing left to do, and is kept, since it tells why things are as they are |
| Stopped | was given up on the way, with what had been set up either taken into use or taken down |
| Dropped | was given up before it came into force, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a project needs an environment, an element is to be replaced or moved, it is asked where the infrastructure is to go, or something is being set up and nobody has written down how | a draft holding the elements known, with what is already set up or paid entered as such |
| Ask again | the agent | no decision has come by the day the first step needs one | the one who decides told what waits and by when it is too late, or the steps moved with those who rely on them told |
| Put in force | the party that decides on the infrastructure; the agent, who records the decision | the draft passes the checks of `SKILL.md`, those whose work it touches have read it, and it is presented for the decision | the decision recorded with the money granted, and everyone who has a step told |
| Revise | the party that decides on the infrastructure; the agent, for a date nobody else waits for | a step cannot be done as planned, a trial fails, money is cut, or the work comes to need something else | the change with its reason, the steps already taken checked against it, and those who wait for a changed step told |
| Complete | the agent, on the word of whoever answers for the infrastructure | each step is done, or was taken over by a later plan | the end recorded, the cost compared with the plan, what is left in the description of the infrastructure, and the old elements gone or named with their last day |
| Stop | the party that decides on the infrastructure; the agent, who records it | what the plan was for is no longer wanted, or cannot be reached | the reason recorded, each element begun taken into use or taken down, orders called off, and those who relied on the plan told what they work with instead |
| Drop | the party that decides on the infrastructure; the agent, who records it | the draft is no longer wanted | the reason recorded |

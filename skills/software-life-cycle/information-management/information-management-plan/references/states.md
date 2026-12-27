# States of the plan

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and binds no one |
| In force | is what the information of the project is kept by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer binds, and is kept as a record |

## Transitions

Move a plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or the user agrees to form one where the project has none | a draft holding the elements known, and what is to be done with the items that do not fit it |
| Put in force | the party that decides on the project's rules; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, with the acquirer's agreement where the plan is agreed with it, and those with a duty in the plan informed |
| Revise | the party that decides on the project's rules; the agent, who records the decision | a change of the plan passes the checks of `SKILL.md` and is presented for the decision, such as a new kind of item | the change recorded with its reason and the decision, the earlier text retrievable, and those it concerns informed |
| Drop | the agent, on the decision that drops it | the plan is no longer wanted | the reason recorded |
| End | the agent, on the decision that ends it | the project ends, or another plan takes the place of this one | the end recorded with its date, and the items archived, passed on or removed as the plan says |

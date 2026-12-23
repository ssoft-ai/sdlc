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
| Draft | is being formed, and no money is spent by it |
| In force | is what the project adds capacity by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer applies, and is kept as a record |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or the user agrees to form one where a limit comes within reach | a draft holding the elements known |
| Put in force | the party that decides on the cost of the service; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, the thresholds watched, and those who carry the steps out informed |
| Revise | the party that decides on the cost of the service; the agent, who records the decision | the load, the service or a price departs from the plan so that a step or its time changes, and the change is presented for the decision | the change recorded with its reason and the decision, the earlier text retrievable |
| Drop | the agent, on the decision that drops it | the plan is no longer wanted | the reason recorded |
| End | the agent; where the plan ends before its period, on the decision that ends it | the period planned for ends, the service ends, or another plan takes the place of this one | the end recorded with its date |

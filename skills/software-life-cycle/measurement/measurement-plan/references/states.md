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
| Draft | is being formed, and no value is collected by it but to try it |
| In force | is what the project measures by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer applies, and is kept with the values collected by it |

## Transitions

Move a plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or a measure is to be collected again and again and no plan covers it | a draft holding what is known for each part of the form |
| Put in force | the party that decides on the project's rules; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, with the acquirer's agreement where the plan is agreed with it, and those whose work gives the data informed |
| Revise | the party that decides on the project's rules; the agent, who records the decision | a change of the plan passes the checks of `SKILL.md` and is presented for the decision, such as a new need or a measure nobody decides by | the change recorded with its reason and the decision, the earlier text retrievable, and those it concerns informed |
| Drop | the agent, on the decision that drops it | the plan is no longer wanted | the reason recorded |
| End | the agent, on the decision that ends it | the project ends, or another plan takes the place of this one | the collection stopped where no other plan takes it over, and the values kept as long as the plan says |

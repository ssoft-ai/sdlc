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
| In force | is what those who handle the information keep to |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer binds, and is kept as a record |

## Transitions

Move a plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or the user agrees to form one where the project has none | a draft holding the elements known, with what is so and what is only intended told apart |
| Put in force | the party that answers for the information; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, and those who keep to the plan informed |
| Revise | the party that answers for the information; the agent, who records the decision | a change of the plan passes the checks of `SKILL.md` and is presented for the decision, such as after an incident, a new kind of information or a new supplier | the change recorded with its reason and the decision, the earlier text retrievable, and those it concerns informed |
| Drop | the agent, on the decision that drops it | the plan is no longer wanted | the reason recorded |
| End | the agent, on the decision that ends it | the information is no longer held, or another plan takes the place of this one | the end recorded with its date |

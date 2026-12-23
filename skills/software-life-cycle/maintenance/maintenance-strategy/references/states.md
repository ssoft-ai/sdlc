# States of the strategy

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

| State | The strategy |
|---|---|
| Draft | is being formed, and promises nothing |
| In force | is what users are told and the project works by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer applies, and is kept as a record |

## Transitions

Move the strategy between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a strategy is asked for, or the user agrees to form one where the product in use has none | a draft holding what is known for each part of the form |
| Put in force | the party that answers for the product; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, the preventive work scheduled, and those concerned informed |
| Revise | the party that answers for the product; the agent, who records the decision | a change of the strategy is asked for or needed, passes the checks of `SKILL.md` and is presented for the decision | the change recorded with its reason and the decision, the earlier text retrievable, and those concerned informed |
| Drop | the agent, on the decision that drops it | the strategy is no longer wanted | the reason recorded |
| End | the agent, on the decision that ends it | the product is retired, or another strategy takes the place of this one | the end recorded with its date, and what is still open passed on |

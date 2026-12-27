# States of the plan

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Completed: Complete
    InForce --> Stopped: Stop
    Dropped --> [*]
    Completed --> [*]
    Stopped --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed or agreed |
| In force | is what the acceptance goes by |
| Dropped | was given up before it came into force |
| Completed | has been carried out, and the acceptance is decided |
| Stopped | is no longer needed, as nothing is accepted by it any more, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | something is to be delivered whose acceptance needs more than a look | a draft holding the elements known |
| Put in force | whoever decides on the acceptance; the agent, who records the decision | the draft passes the checks of `SKILL.md`, and the supplier has agreed where the agreement asks for it | the decision recorded, and those who check and the supplier told |
| Revise | whoever put the plan in force; the agent, who records the decision | a criterion or a date has changed, or a check cannot be done as planned | the change recorded with its reason, the supplier told, and the earlier text retrievable |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Complete | the agent | the acceptance is decided, and no further delivery is checked by the plan | the acceptance record concluded |
| Stop | the agent, on the decision that stops it | the delivery or its acceptance is given up | the reason recorded, and those who check told |

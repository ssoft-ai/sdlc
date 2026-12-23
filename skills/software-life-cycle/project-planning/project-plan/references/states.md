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
| Draft | is being formed; no work is directed by it |
| In force | is what the work is directed by and assessed against |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer directs work, and is kept as a record |

## Transitions

Move a plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | work is to be planned, or work under way has no plan and needs it | a draft holding what is known for each part of the form, with what is still open marked |
| Put in force | the party that decides on the plans of the project; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, the approved plan kept as the baseline, and those with a task or a duty in it informed; for a piece of work that changes no plan in force, the decision to do it is the decision on its plan, and no baseline is needed |
| Revise | the party that decides on the plans of the project; the agent, who records the decision | a change of what was approved, such as the goals, the scope or the dates, passes the checks of `SKILL.md` and is presented for the decision, or is what the party that decides asked for | the change recorded with its reason, its effect and the decision, the earlier version retrievable, and those it concerns informed |
| Drop | the agent, on the decision that drops it | the work is not going to be done | the reason recorded, and what was requested for it given back |
| End | the agent; where the work is stopped before its goals are reached, on the decision that stops it | the goals are reached, or the work is stopped | the end recorded with its date and what was reached, and what is still open passed on |

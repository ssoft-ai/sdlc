# States of the plan

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Approved: Approve
    Approved --> Approved: Revise
    Approved --> Completed: Complete
    Draft --> Dropped: Drop
    Approved --> Dropped: Drop
    Completed --> [*]
    Dropped --> [*]
```

| State | The plan |
|---|---|
| Draft | is being formed |
| Approved | is what the validation is carried out by |
| Completed | is finished, and is kept with its results |
| Dropped | is no longer carried out, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or a validation is needed whose actions nothing in force sets, such as a plan or the request | a draft holding the elements known |
| Approve | the party that decides on the validation; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, and those with a duty in the plan informed |
| Revise | the party that decides on the validation; the agent, who records the decision | a change of the approved plan passes the checks of `SKILL.md` and is presented for the decision | the change recorded with its reason and the decision, the earlier text retrievable, and those with a duty in the plan informed |
| Complete | the agent | the validation is done or stopped | the plan referring to the results, with each action not performed named |
| Drop | the party that decides on the validation; the agent, who records the decision | the answer is no longer needed, or can no longer change anything | the reason recorded, and those informed who agreed to take part |

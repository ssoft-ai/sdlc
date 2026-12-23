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
| Approved | is what the verification is carried out by |
| Completed | is finished, and is kept with its results |
| Dropped | is no longer carried out, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or verification is needed whose actions nothing in force sets, such as a plan, the project's rules or the request | a draft holding what is known for each part of the form |
| Approve | the party that decides on the verification of the project; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, and those with a duty in the plan informed |
| Revise | the party that decides on the verification of the project; the agent, who records the decision | a change of the approved plan passes the checks of `SKILL.md` and is presented for the decision, such as where the scope or a risk changes | the change recorded with its reason and the decision, the earlier text retrievable, and those with a duty in the plan informed |
| Complete | the agent | the completion criteria are met, or a decision ends the verification without them | the results referred to, and each action not performed named with its reason |
| Drop | the party that decides on the verification of the project; the agent, who records the decision | a decision ends the need for the verification | the decision recorded with its reason |

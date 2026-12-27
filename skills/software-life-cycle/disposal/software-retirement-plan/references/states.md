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
| Draft | is being formed, and nothing is shut down by it |
| Approved | is what the retirement is carried out by |
| Completed | has each step done, and is kept as a record |
| Dropped | was given up, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or the retirement takes steps, such as a shutdown or a move of the users | a draft holding what is known for each part of the form |
| Approve | the party that decides on the software; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, and those with a step in the plan informed |
| Revise | the party that decides on the software; the agent, who records the decision | a user, a date or a condition turns out otherwise, and the change passes the checks of `SKILL.md` and is presented for the decision | the change recorded with its reason and the decision, each date that hangs on a changed one worked out anew, the earlier text retrievable, and those told whom the change concerns |
| Complete | the agent | the last step is done | the result of each step recorded, and what goes on afterwards passed to those who do it |
| Drop | the agent, on the decision that drops it | the software stays in use | the reason recorded, and those told who were told of the retirement |

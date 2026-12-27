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
| Draft | is being formed, and no part is combined by it |
| Approved | is in force, and the parts are combined by it |
| Completed | is finished, and is kept with its results |
| Dropped | is no longer carried out, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or parts are to be combined in more than a step whose order nothing in force sets, such as a plan, the project's rules or the request | a draft holding what is known for each part of the form |
| Approve | the party that decides on the integration; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, and those with a duty in the plan informed |
| Revise | the party that decides on the integration; the agent, who records the decision | a change of the approved plan passes the checks of `SKILL.md` and is presented for the decision, such as where a part comes late | the change recorded with its reason and the decision, the earlier text retrievable, and those with a duty in the plan informed |
| Complete | the agent | the last step has passed its checks | the plan referring to the record of the results |
| Drop | the agent, on the decision that drops it | the integration is no longer to be done by the plan | the reason recorded |

A plan carried out whole within the work that forms it needs no transition: present it with the output of that work.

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
| Draft | is being formed, and nothing in the environment in use is changed by it |
| Approved | is what the installation is carried out by |
| Completed | is finished, and is kept with the record of the installation |
| Dropped | is no longer carried out, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or no plan in force, such as the release plan, holds the steps of an installation that interrupts a service in use, takes data over or cannot be taken back | a draft holding the elements known |
| Approve | the party that decides on the installation; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, and those with a duty in the plan informed |
| Revise | the party that decides on the installation; the agent, who records the decision | a change of the approved plan passes the checks of `SKILL.md` and is presented for the decision | the change recorded with its reason and the decision, the earlier text retrievable, and those informed who have a duty in the plan or were told the earlier text |
| Complete | the agent | the system is accepted in its environment, or the way back is completed, and what remains is passed on | the plan referring to the installation record |
| Drop | the agent, on the decision that drops it | the installation is no longer to be carried out by the plan | the reason recorded, and those informed who were told of the installation |

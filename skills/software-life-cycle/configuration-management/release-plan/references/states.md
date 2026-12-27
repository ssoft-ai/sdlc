# States of the release plan

## States

The states below belong to the plan of a release; a plan covering several releases holds the state of each under Releases.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Approved: Approve
    Draft --> Dropped: Drop
    Approved --> Approved: Revise
    Approved --> Completed: Complete
    Approved --> Dropped: Drop
    Completed --> [*]
    Dropped --> [*]
```

| State | The plan of the release |
|---|---|
| Draft | is being formed, and nothing is released by it |
| Approved | is what the release is prepared by and, once the release is approved, carried out by |
| Completed | records a release delivered, or a failed one with what was done about it, and is kept as a record |
| Dropped | belongs to a release that will not be made, and is kept as a record with the reason |

## Transitions

Move the plan of a release between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a release is asked for or scheduled, or a change is assigned to a release that has no plan | a draft in the place the project plans its releases in |
| Approve | the party that decides on the releases of the project; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, and those with a duty in the plan informed |
| Revise | the party that decides on the releases of the project; the agent, who records the decision | a change of the approved plan passes the checks of `SKILL.md` and is presented for the decision, such as where a change is not ready by its date | the change recorded with its reason and the decision, the earlier text retrievable, and those with a duty in the plan informed |
| Complete | the agent | the release is accepted where it was provided, or what the plan provides for a failed release is done | the outcome recorded with its date: what was delivered to whom, or what failed and what was done; and each content item not delivered assigned to another release or returned to the tracker |
| Drop | the party that decides on the releases of the project; the agent, who records the decision | a decision ends the release | the decision recorded with its reason, and each content item assigned to another release or returned to the tracker |

# States of the guide

## States

The states below belong to a version of the guide.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> InForce: Put in force
    Draft --> Dropped: Drop
    InForce --> Superseded: Supersede
    InForce --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The version of the guide |
|---|---|
| Draft | is being formed or changed |
| In force | is what the operators work by |
| Dropped | was given up before it came into force |
| Superseded | is replaced by a later version, and is kept as a record |
| Ended | no longer applies, as the system is no longer operated by it, and is kept as a record |

## Transitions

Move a version of the guide between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a guide is asked for, or the user agrees to form one where those who operate the system have none | a draft holding the elements known |
| Revise | the agent | a change is asked for, a change of the system alters what the guide says, or a step is found wrong or missing, such as in an incident | a new version in Draft; the version in force stays so until the new one takes its place |
| Put in force | the party that answers for the operation; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, the version where the operators find it, and the operators informed |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version is put in force | the version retrievable as a record |
| End | the agent, on the decision that ends it | the system is retired, or is operated in another way | the version marked as no longer applying |

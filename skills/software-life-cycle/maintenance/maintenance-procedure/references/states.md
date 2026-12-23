# States of the procedure

## States

The states below belong to a version of the procedure.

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

| State | The version of the procedure |
|---|---|
| Draft | is being formed or changed |
| In force | is what the work is done by |
| Dropped | was given up before it came into force |
| Superseded | is replaced by a later version, and is kept as a record |
| Ended | no longer applies, and is kept as a record |

## Transitions

Move a version of the procedure between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a procedure is asked for, or the user agrees to form one for work that recurs and has none | a draft holding the elements known |
| Revise | the agent | a change is asked for, a change of the product alters a step, or the work by the procedure went wrong | a new version in Draft; the version in force stays so until the new one takes its place, unless it does harm |
| Put in force | the party that answers for the maintenance; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, and the version where those who do the work find it |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version is put in force | the version retrievable as a record |
| End | the agent, on the decision that ends it | the work is no longer done, or the version does harm and no other takes its place yet | the version marked as no longer applying |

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
| Draft | is being formed or changed, and promises nothing |
| In force | is what users are told and those who answer work by |
| Dropped | was given up before it came into force |
| Superseded | is replaced by a later version, and is kept as a record |
| Ended | no longer applies, as the support has ended, and is kept as a record |

## Transitions

Move a version of the procedure between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a procedure is asked for, or the user agrees to form one where the product has none | a draft holding the elements known |
| Revise | the agent | a change is asked for, or what the procedure says no longer holds or does not work | a new version in Draft; the version in force stays so until the new one takes its place |
| Put in force | the party that answers for the support; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, the channels working, and the users and those who answer informed |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version is put in force | the version retrievable as a record |
| End | the agent, on the decision that ends the support | the support ends | the users told, and the open requests answered or passed on |

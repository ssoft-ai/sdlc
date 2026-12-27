# States of the instructions

## States

The states below belong to a version of the instructions.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> InForce: Approve
    Draft --> Dropped: Drop
    InForce --> Superseded: Supersede
    InForce --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The version of the instructions |
|---|---|
| Draft | is being formed or changed, and nothing is delivered by it |
| In force | is what deliveries are made and received by |
| Dropped | was given up before anything was delivered by it |
| Superseded | was replaced by a later version, and is kept for those who received a delivery by it |
| Ended | no longer holds, as the release is no longer delivered, and is kept as a record |

## Transitions

Move a version of the instructions between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a release or a product is to be delivered and no instructions hold for it | a draft with the contents and the steps, taken from the release and its plan |
| Revise | the agent | the contents, the way or the environment changes, or a step proves wrong | a new version in Draft; the version in force holds until the new one takes its place, except for the step that is wrong, which is stopped at once, and those told who have already carried it out |
| Approve | whoever answers for the release; the agent, who records the decision | the draft passes the checks of `SKILL.md`, and its steps were tried | the decision recorded, and those who deliver told |
| Drop | the agent, on the decision that drops it | the release is not delivered | the reason recorded |
| Supersede | the agent | a later version is approved | the version marked, and those told who still have a delivery under way by it |
| End | the agent | the release is no longer delivered | the instructions marked, and the places that point to them changed |

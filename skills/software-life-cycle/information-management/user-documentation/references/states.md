# States of the documentation

## States

The states below belong to a version of the documentation, or of a part of it that is changed on its own.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> InForce: Release
    Draft --> Dropped: Drop
    InForce --> Superseded: Supersede
    InForce --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
    InForce: Released
```

| State | The version of the documentation |
|---|---|
| Draft | is being formed or changed with the product it describes |
| Released | is what the users read |
| Dropped | was given up before its release |
| Superseded | is replaced by a later version for the same versions of the product |
| Ended | no longer applies, as its version of the product is no longer used |

## Transitions

Move a version of the documentation between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | documentation is asked for, or the user agrees to form it where the users have none | a draft holding what is known for each part of the form |
| Revise | the agent | a change of the product alters what its users do or see, a user did not get on with the documentation, or a change is asked for | a new version in Draft; the released version stays so until the new one takes its place |
| Release | the agent; where the project requires an approval, on the decision of the party that gives it | the draft passes the checks of `SKILL.md`, and the version of the product it describes is, or is being, released | the version where its readers find it, and the decision recorded where there was one |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version for the same versions of the product is released | the later version in its place, and the earlier one retrievable |
| End | the agent, on the decision that ends the support of the version of the product | that version is no longer used | the version marked as no longer applying, or removed from where users find it |

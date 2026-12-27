# States of the policy

## States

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

| State | The policy |
|---|---|
| Draft | is being formed, and binds no one |
| In force | is what the work follows |
| Dropped | was given up before it came into force, and is kept with the reason |
| Superseded | is replaced by a later version, and is kept as a record |
| Ended | no longer applies, with no policy in its place, and is kept as a record |

## Transitions

Move a version of the policy between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a policy is asked for, or the user agrees to form one where the project has none | a draft holding what is known for each part of the form |
| Revise | the agent | a rule fails in practice, or the way of working is to change | a new version in Draft; the version in force stays so until the new one takes its place |
| Put in force | the party that sets the project rules; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, those who work by the policy told what is different and from when, and what still tells the former way brought in line or named to those who keep it |
| Drop | the agent, on the decision that drops it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version comes into force | the earlier version marked and retrievable |
| End | the agent, on the decision that ends it | the work it was for has ended | the end recorded with its date |

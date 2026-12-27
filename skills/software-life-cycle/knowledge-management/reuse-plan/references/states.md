# States of the plan

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Confirm
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and binds no project |
| In force | is what the projects and those who make shared parts work by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer binds, and is kept as a record |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the user asks for a plan, or agrees to one where products are seen to make the same thing | a draft holding the elements known, what is made more than once or copied first |
| Put in force | the party that decides for the projects it binds; the agent, who records the decision | the draft passes the checks of `SKILL.md`, was reviewed with those who steer reuse and the managers concerned, and is presented for acceptance | the acceptance and the means granted recorded, and the projects it binds and everyone with a duty in it told |
| Confirm | the party that backs the plan; the agent, who records the answer | the time for it has come, or time or money the plan needs is taken away | the answer recorded with its date, and Revise or End begun where the backing is less or gone |
| Revise | the party that decides for the projects it binds; the agent, who records the decision | a change of the plan passes the checks of `SKILL.md` and is presented for the decision, such as after an evaluation of reuse or where projects keep asking for the same exception | the change recorded with its reason and the decision, the earlier text retrievable, each duty left with someone who has taken it on, and those it concerns told, a product that waits for what is given up among them |
| Drop | the agent, on the decision that drops it | the plan is no longer wanted or finds no backing | the reason recorded, and those who had agreed to a duty told |
| End | the agent, on the decision that ends it | the effort has done its work, is no longer backed, or another plan takes the place of this one | the end recorded with its reason, each asset in use left with a maintainer or on its way to retirement, and the projects told which rules no longer bind them |

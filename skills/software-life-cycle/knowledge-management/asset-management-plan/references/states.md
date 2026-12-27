# States of the plan

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    Draft --> Dropped: Drop
    InForce --> Ended: End
    Dropped --> [*]
    Ended --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and binds no one |
| In force | is what the assets are kept by |
| Dropped | was given up before it came into force, and is kept with the reason |
| Ended | no longer binds, and is kept as a record, since assets taken in under it can still be in use |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a plan is asked for, or the user agrees to form one where assets are shared without one | a draft holding what is known for each part of the form, and the assets already shared, each with its maintainer or with the word that it has none |
| Put in force | the party that decides for the teams it binds; the agent, who records the decision | the draft passes the checks of `SKILL.md`, was reviewed with those who engineer the domains and those who run the reuse program where there are such, and is presented for the decision | the decision recorded, and those who maintain or use an asset told where the plan stands |
| Revise | the party that decides for the teams it binds; the agent, who records the decision | a change of the plan passes the checks of `SKILL.md` and is presented for the decision, such as where a criterion lets in what fails in use | the change recorded with its reason and the decision, the earlier text retrievable, it being settled whether the assets already taken in have to meet a new criterion and by when, and those it concerns told |
| Drop | the agent, on the decision that drops it | the plan is no longer wanted | the reason recorded |
| End | the agent, on the decision that ends it | assets are no longer shared, or another plan takes the place of this one | the end recorded with its date, and each asset still in use passed to the other plan, given to someone who maintains it, or retired with its users told |

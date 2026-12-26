# States of the model

## States

The states below belong to a version of the model.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> InForce: Put in force
    InForce --> InForce: Depart
    Draft --> Dropped: Drop
    InForce --> Superseded: Supersede
    InForce --> Retired: Retire
    Dropped --> [*]
    Superseded --> [*]
    Retired --> [*]
    InForce: In force
```

| State | The version of the model |
|---|---|
| Draft | is being formed or revised, and no product is built to it |
| In force | is what the products of the domain and its assets are made to |
| Dropped | was given up before it came into force, and is kept with the reason |
| Superseded | is replaced by a later version, and is kept as long as a product is built to it |
| Retired | no longer guides anything, and is kept as a record |

## Transitions

Move a version of the model between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, or whoever engineers the domain | several systems of a field are to share words, parts or a structure, or the user asks for a model | a draft holding the boundaries, the words and the concepts known, each with where it comes from |
| Revise | the agent, or whoever keeps the model | a change of it is asked for and accepted, such as for a new product, a need nobody had foreseen, or a term that keeps being misunderstood | a new version in Draft, with those who build the products or keep the assets told what it changes for them; the version in force stays so until the new one takes its place |
| Put in force | the one who decides on the model; the agent, who records the decision | the draft passes the checks of `SKILL.md`, and was reviewed with those who build the products, the asset manager, experts of the field and users | the decision recorded, the version baselined and handed to the asset manager, and those who build the products or keep the assets told |
| Depart | the one who decides on the model; the agent, who records the decision | a product needs what the model does not admit | the departure entered with its reason and its end, or the product brought in line, or a change of the model asked for |
| Drop | the agent, on the decision that drops it | the systems turn out to have too little in common, or nobody is going to build to it | the reason recorded |
| Supersede | the agent | a later version comes into force | the earlier version marked, and settled for each product and each asset whether and when it moves to the new one |
| Retire | the agent, on the decision that retires it | the domain is given up, or no system or asset follows the model any more | the decision recorded, and those who engineer the neighbouring domains told |

# States of the standard

## States

The states below belong to a version of the standard.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Approved: Approve
    Draft --> Withdrawn: Withdraw
    Approved --> Superseded: Supersede
    Approved --> Withdrawn: Withdraw
    Superseded --> [*]
    Withdrawn --> [*]
```

| State | The version of the standard |
|---|---|
| Draft | is being formed or changed and binds no code |
| Approved | is in force |
| Superseded | is replaced by a later approved version, and kept as a record |
| Withdrawn | is no longer proposed or in force, with no version in its place, and kept as a record |

## Transitions

Move a version of the standard between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | the user asks for a standard, or agrees to form it where the project has none | a draft in the place the project keeps its rules |
| Revise | the agent | a rule of the standard in force is missing, wrong or to be changed | a draft taken from the version in force, naming the change and its reason |
| Approve | the party that decides on the rules of the project; the agent, who records the decision | the draft passes the checks of `SKILL.md` and is presented for the decision | the decision recorded, the settings of the tools in force, and those the standard binds informed |
| Supersede | the agent | a later version is approved | the earlier version retrievable |
| Withdraw | the party that decides on the rules of the project; the agent, who records the decision | a decision drops the draft or ends the standard | the decision recorded, the version retrievable |

Where the means the project keeps the standard in do not show the state of a version, record the state with it.

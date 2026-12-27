# States of the proposal

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Submitted: Submit
    Submitted --> Draft: Rework
    Submitted --> Evaluated: Evaluate
    Evaluated --> Draft: Rework
    Evaluated --> Approved: Approve
    Evaluated --> Declined: Decline
    Approved --> Draft: Rework
    Approved --> Completed: Complete
    Draft --> Withdrawn: Withdraw
    Submitted --> Withdrawn: Withdraw
    Evaluated --> Withdrawn: Withdraw
    Approved --> Withdrawn: Withdraw
    Declined --> [*]
    Withdrawn --> [*]
    Completed --> [*]
```

| State | The proposal |
|---|---|
| Draft | is being formed or reworked |
| Submitted | waits for the judgement of those who know the asset |
| Evaluated | holds whether the asset suits the use, and waits for the decision |
| Approved | may be carried out, and work can rest on it |
| Declined | was not taken, and is kept with the reason |
| Withdrawn | was taken back, and is kept with the reason |
| Completed | has been carried out, and is kept as the ground of the reuse |

## Transitions

Move a proposal between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | an asset could meet a need of the project, or the project has made an element others can use | a draft holding the elements known |
| Submit | the agent | the draft passes the checks of `SKILL.md` | the proposal with those who judge the asset, and the one who decides told of the date |
| Rework | the agent | the judgement or the decision asks for more, or something the proposal rests on has changed, such as the version of the asset or the requirement | what is asked for or has changed noted in the proposal, and those who already rely on it told |
| Evaluate | the asset manager, or the maintainer of the asset where there is none | the proposal is submitted | the evaluation recorded in the proposal and returned to the one who proposed: for an asset, whether it suits the use; for an element offered, whether it meets the criteria for assets |
| Approve | the one the proposal names for the decision; the agent, who records the decision | the evaluation leaves nothing open that could turn the decision | the decision recorded, and the work it calls for given to someone |
| Decline | the one the proposal names for the decision; the agent, who records the decision | the asset does not suit the use, or another way is better | the reason and the way taken instead recorded, and the one who proposed told |
| Withdraw | the agent, on the word of the one who proposed | the reuse is no longer wanted, or what was approved turns out not to work | the reason recorded, and those who judge it, decide on it or rely on it told |
| Complete | the agent | the asset works in the product, or the element stands in the store with its specification | the use entered in the asset use data, and what came out otherwise than proposed noted, such as the cost |

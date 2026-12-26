# States of the proposal

## States

```mermaid
stateDiagram-v2
    [*] --> Raised: Raise
    Raised --> Raised: Complete
    Raised --> Accepted: Accept
    Raised --> PutOff: Put off
    Raised --> Declined: Decline
    Raised --> Joined: Join
    Raised --> Withdrawn: Withdraw
    PutOff --> Raised: Look again
    PutOff --> Joined: Join
    PutOff --> Withdrawn: Withdraw
    Declined --> Raised: Look again
    Accepted --> CarriedOut: Close
    Accepted --> Raised: Look again
    Declined --> [*]
    Joined --> [*]
    Withdrawn --> [*]
    CarriedOut --> [*]
    PutOff: Put off
    CarriedOut: Carried out
```

| State | The proposal |
|---|---|
| Raised | is recorded, and is completed until it can be decided on |
| Accepted | is going to be carried out, by itself or in an improvement plan |
| Put off | is neither accepted nor declined, and waits for a day or an event it names |
| Declined | is not going to be carried out, and is kept with the reason |
| Joined | goes on in another proposal it names, with its cases |
| Withdrawn | was taken back by whoever raised it, or no longer has an object |
| Carried out | has changed the way of working, and is kept with what came of it |

## Transitions

Move the proposal between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Raise | anyone who sees that the work could go better; the agent, where the user agrees | something goes wrong because of the way of working, or someone sees a better one | it recorded with what is known where such ideas are kept, and whoever looks after them told |
| Complete | the agent, with whoever raised it | an element needed for the decision is missing, or those concerned have something to say | the element added, or that it is not known |
| Accept | the party that decides, which is the one that sets the project rules unless the opening of the proposal names another; the agent, who records the decision | the proposal passes the checks of `SKILL.md` and is presented for the decision | the decision recorded with who carries it out and by when, the proposal entered in the improvement plan where it needs one, and whoever raised it told |
| Put off | the party that decides, which is the one that sets the project rules unless the opening of the proposal names another; the agent, who records the decision | it cannot be decided now, or something else comes first | the reason recorded, with the day or the event it is looked at again, and whoever raised it told |
| Decline | the party that decides, which is the one that sets the project rules unless the opening of the proposal names another; the agent, who records the decision | it is not worth its cost, does not answer the problem, or goes against a goal | the reason recorded, and whoever raised it told |
| Join | the agent | another proposal asks for the same or answers the same cause | its cases added to the other, each naming the other, and whoever raised it told |
| Withdraw | whoever raised it; the agent, who records it | it is no longer wanted, or what it was about is gone | the reason recorded |
| Look again | the agent | the day or the event has come, a new case or fact is known, or what was accepted cannot be carried out | what is different since the decision added, and the proposal before those who decide |
| Close | the agent | the change is in force | what was done recorded, with what it has brought or when that is looked at, and those concerned told |

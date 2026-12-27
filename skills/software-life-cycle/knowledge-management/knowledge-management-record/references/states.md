# States of the record

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Shared: Share
    Draft --> Dropped: Drop
    Shared --> Shared: Confirm
    Shared --> Shared: Correct
    Shared --> Withdrawn: Withdraw
    Dropped --> [*]
    Withdrawn --> [*]
```

| State | The record |
|---|---|
| Draft | is being formed, and is not to be relied on |
| Shared | is there for others to apply |
| Dropped | turned out not to be worth keeping |
| Withdrawn | no longer holds or has gone into something else, and is removed, or kept with a word on what replaced it |

## Transitions

Move a record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | something was learned that others can use, or the user asks for it to be kept | a draft holding the elements known |
| Share | the agent; whoever keeps the knowledge base, where the project has it decided | the draft passes the checks of `SKILL.md` | the record stands where those who need it come past, and those who can use it now are told |
| Drop | the agent, on the word of the user where the user asked for it | it is known already, obvious or of use to no one | nothing is left that looks like a record |
| Confirm | whoever applies it or looks it through | it was found to hold | the date brought up to date |
| Correct | the agent | it was found wrong, incomplete or hard to apply | the record corrected in place, and those who may have acted on what was wrong told |
| Withdraw | the agent, who names it to the one who keeps the records; a removal that cannot be undone, on the decision of that one | it no longer holds, its cause is gone, or a rule, a check or a change of the product has taken its place | the record removed or marked, and references to it brought in line |

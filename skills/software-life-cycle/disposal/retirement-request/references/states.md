# States of the request

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Submitted: Submit
    Submitted --> Submitted: Add
    Submitted --> Accepted: Accept
    Submitted --> Declined: Decline
    Submitted --> PutOff: Put off
    PutOff --> Submitted: Take up again
    Draft --> Withdrawn: Withdraw
    Submitted --> Withdrawn: Withdraw
    PutOff --> Withdrawn: Withdraw
    Accepted --> Submitted: Reopen
    Declined --> Submitted: Reopen
    Accepted --> Completed: Complete
    Completed --> [*]
    Declined --> [*]
    Withdrawn --> [*]
    PutOff: Put off
```

| State | The request |
|---|---|
| Draft | is being written, and nobody has to act on it |
| Submitted | lies with the one who decides; the thing goes on as before |
| Put off | waits for a day or an event that is named, and the thing goes on as before |
| Accepted | is what the retirement is planned and carried out by |
| Declined | was answered with no, with the reason; the thing stays in use |
| Withdrawn | was taken back by the one who asked |
| Completed | has been carried out, and refers to the record of it |

## Transitions

Move a request between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | somebody wants something taken out of use, or what is found shows that it is no longer used or cannot be kept up | a draft holding what is known for each part of the form, with the use measured where it can be |
| Submit | the one who asks; the agent, on their word | the draft passes the checks of `SKILL.md` | the request with the one who decides, and those who have to be heard told |
| Add | the agent | a user, a cost or a date comes to light before the decision | the addition visible as one, and the one who decides told |
| Accept | the one who decides; the agent, who records it | those who have to be heard were heard, and the request is to be followed | the decision with its reason, its conditions and the date; whoever plans the retirement, runs the thing or supports it told |
| Decline | the one who decides; the agent, who records it | the thing is to stay | the reason, with what would have to change for another answer; and whoever asked told |
| Put off | the one who decides; the agent, who records it | it cannot be decided yet, such as while the replacement is not there | the reason, the day or the event at which it is looked at again, and who does that |
| Take up again | whoever was named for it; the agent, who brings it up | the day or the event has come | the request brought up to date and again with the one who decides |
| Reopen | the one who decides; the agent, who records it | something new speaks against the decision, such as a user nobody knew of or a use that has ended | what is new in the request; for an accepted one the retirement stopped where it stands, first the steps that run by themselves or cannot be undone, and those told who were told of it |
| Withdraw | the one who asked; the agent, who records it | the reason for it is gone | the reason, and those told who had the request |
| Complete | the agent | the retirement is accepted as done | the reference to the record of what was removed, and whoever asked told |

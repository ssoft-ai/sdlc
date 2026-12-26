# States of the record

## States

```mermaid
stateDiagram-v2
    [*] --> Open: Begin
    Open --> Complete: Complete
    Open --> Stopped: Stop
    Stopped --> Open: Go on
    Complete --> Complete: Follow up
    Complete --> Complete: Correct
    Complete --> Open: Reopen
    Complete --> Closed: Close
    Closed --> Open: Reopen
    Stopped --> Closed: Close
    Closed --> [*]
```

| State | The record |
|---|---|
| Open | is being written while things are removed |
| Stopped | shows what has been removed, while the rest stays in use by a decision |
| Complete | has each action and confirmation; what is left stands in it with its date |
| Closed | has nothing left to follow, and is kept as long as somebody may ask, or as a rule sets |

## Transitions

Move a record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Begin | the agent | the first action of the disposal is about to be taken | the decision and what is to be removed noted, by the plan where there is one |
| Complete | the agent | the last action is done | the checks of `SKILL.md` passed, and the record with whoever accepts the disposal and with those who keep the configuration and the information |
| Stop | the party that decides on the disposal; the agent, who records it | the thing is to be used on, or the disposal cannot go on | the reason, what has been removed already, and what of it is brought back; those told who rely on it |
| Go on | the party that decides on the disposal; the agent, who records it | the reason for stopping is gone | the day noted, and what changed meanwhile looked at again |
| Follow up | the one named under What is left; the agent, who reminds them | the day comes at which something left is to go | the action and what shows it, or the new day with the reason and who decided it |
| Correct | the agent, on what the evidence shows | an entry is found wrong | the correction with the former entry still readable, and those who relied on it told |
| Reopen | the agent | something is found that should have been removed, or something removed is needed again | what was found and where, whoever answers for it told, and the action that deals with it entered |
| Close | the agent | nothing is left that has to go, or a stopped disposal is given up | the place the record is kept in and until when |

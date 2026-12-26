# States of the minutes

## States

```mermaid
stateDiagram-v2
    [*] --> Called: Call
    [*] --> Draft: Record
    Called --> Called: Change
    Called --> Cancelled: Cancel
    Called --> Draft: Record
    Draft --> Issued: Issue
    Issued --> Issued: Correct
    Issued --> Closed: Close
    Cancelled --> [*]
    Closed --> [*]
```

| State | The minutes |
|---|---|
| Called | are the agenda of a meeting to come |
| Draft | are being written, and no one can be held to them yet |
| Issued | are with those invited, and count as what was agreed |
| Cancelled | are the agenda of a meeting that was not held |
| Closed | leave nothing open that is not followed elsewhere, and are kept |

## Transitions

Move the minutes between their states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Call | the agent, for whoever calls the meeting | something needs several people at the same time | the agenda with those invited, early enough for what has to be prepared |
| Change | the agent, for whoever calls the meeting | a topic, the time or a participant changes, or someone without whom a topic cannot be settled cannot come | those invited told of the change |
| Cancel | whoever called the meeting | its purpose is reached or gone, or those it needs cannot come | those invited told, with what becomes of the topics |
| Record | whoever the meeting names, or the agent from the notes or the recording | the meeting is held | a draft holding what the form of `SKILL.md` asks for |
| Issue | whoever wrote the draft | the draft passes the checks of `SKILL.md` | the minutes with those who came, those who were invited and those who have something to do |
| Correct | whoever wrote the minutes | someone who came says that they do not tell what was said or agreed | the correction agreed by those it concerns and sent to all who had the minutes; where they do not agree, both views |
| Close | the agent | each action and each open question is settled, or has been taken over by the tracker, a register or the agenda of the next meeting | where each went noted |

# States of the record

## States

```mermaid
stateDiagram-v2
    [*] --> Proposed: Form
    [*] --> InForce: Write down afterwards
    Proposed --> Proposed: Answer otherwise
    Proposed --> InForce: Agree
    Proposed --> Declined: Decline
    InForce --> InForce: Change
    InForce --> Concluded: Conclude
    InForce --> Released: Release
    Declined --> [*]
    Concluded --> [*]
    Released --> [*]
    InForce: In force
```

| State | The commitment |
|---|---|
| Proposed | is worded, and not everyone it binds has agreed; nothing rests on it |
| In force | binds those who agreed, and the plan can rest on it |
| Declined | was not given, and is kept with the reason |
| Concluded | has been carried out or its time is over, and says whether it was kept |
| Released | holds no longer, although it was not carried out to its end, and is kept with the reason |

## Transitions

Move a commitment between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | someone is asked for a commitment or offers one, or a decision needs people or means to be carried out | the wording with each one who has to agree |
| Write down afterwards | the agent | a promise was given in a talk or is being carried out already, and nobody has written it down | the wording sent to the one who gave it and confirmed by them, with the day it was given; what they do not confirm is worded anew by Form |
| Answer otherwise | whoever is asked to agree; the agent, who records it | one of them agrees to less, to another date or under a condition | the new wording with everyone it binds, and the former answers asked for anew where it touches them |
| Agree | each one it binds; the agent, who records the answers | each has seen the same wording | the agreement of each recorded with its date, the plan brought in line, and those whose work gives way told |
| Decline | whoever is asked to agree; the agent, who records it | one of those it needs says no and no other wording is found, or what it was for is given up before all have agreed | the reason recorded, and the one who relied on it told |
| Change | each one it binds; the agent, who records it | what was promised is no longer enough, needed or possible, or someone takes the place of another | the change agreed on by those it touches, recorded with its reason, the plan brought in line, and those told who rely on it |
| Conclude | the agent, on the word of the one who received | what was promised is done, or its time is over | whether it was kept recorded, what was lent given back, those who gave it told, and what is still missing asked for anew or left |
| Release | the side that has the right to, or both; where neither can give way, whoever stands above both; the agent, who records it | a side cannot or does not want to go on, or the work it is for is given up | the end asked for compared with the end the promise allows, such as after a notice, the end recorded with its day and its reason, what is still owed or lent settled, and those who relied on it told before the day |

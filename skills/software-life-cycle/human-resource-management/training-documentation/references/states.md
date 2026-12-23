# States of the documentation

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> InUse: Release
    Draft --> Dropped: Drop
    InUse --> Superseded: Supersede
    InUse --> Ended: End
    Dropped --> [*]
    Superseded --> [*]
    Ended --> [*]
    InUse: In use
```

| State | The documentation |
|---|---|
| Draft | is being formed, or tried with a first group that knows it is a trial |
| In use | is taught with |
| Dropped | was given up before it was used |
| Superseded | is replaced by a later version |
| Ended | is no longer taught with, and nothing replaces it |

## Transitions

Move a version of the documentation between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a training needs material, and there is none that serves | a draft holding the elements known |
| Revise | the agent | what it teaches has changed, or those who learned or taught with it got stuck | a new version in Draft; the version in use stays so until the new one takes its place |
| Release | whoever answers for the training; the agent, who records it | the draft passes the checks of `SKILL.md` | the documentation available to those who learn and teach |
| Drop | the agent, on the word of whoever asked for it | the draft is no longer wanted | the reason recorded |
| Supersede | the agent | a later version is in use | the earlier version taken from where it is found by those who learn |
| End | the agent, on the decision of whoever answers for the training | its subject is gone, or nobody is trained by it any more | the documentation taken from where it is found, and references to it brought in line |

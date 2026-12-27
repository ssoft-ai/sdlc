# States of the description

## States

The states below belong to the description of a version of the set.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Released: Release
    Draft --> Dropped: Drop
    Released --> Released: Correct
    Released --> Released: Take out
    Released --> Replaced: Replace
    Released --> Withdrawn: Withdraw
    Replaced --> Replaced: Correct
    Replaced --> Replaced: Take out
    Replaced --> Withdrawn: Withdraw
    Withdrawn --> Withdrawn: Take out
    Released --> Deleted: Delete
    Replaced --> Deleted: Delete
    Withdrawn --> Deleted: Delete
    Dropped --> Deleted: Delete
    Deleted --> [*]
```

| State | The version of the set |
|---|---|
| Draft | is being gathered, prepared or looked into, and only trials are made with it, unless whoever answers for the data decides otherwise |
| Released | can be used as its description says, and its samples are no longer changed, except as Take out states |
| Replaced | has a later version in its place, and is kept so that results on it can be repeated |
| Withdrawn | must not be used any longer, and the reason stands in the description |
| Dropped | was given up before anything was made from it |
| Deleted | is gone; the description is kept without the data, as long as a model made from them can be asked about |

## Transitions

Move the description of a version between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent, or whoever makes or takes in the set | a data set is made or taken in, or is found without a description | a draft holding what is known for each part of the form, the origin and the terms first, and each step entered when it is done |
| Revise | the agent, or whoever looks after the set | samples, labels or their preparation are to be changed after the release | a draft for a new version that names what is different; the former one stays as it is until it is replaced |
| Release | whoever answers for the data; the agent, who records it | the draft passes the checks of `SKILL.md`, and the data requirements, where there are any, are met or their shortfall is accepted | the version fixed under its name with its description and its scripts, and those who wait for it told |
| Drop | the agent, on the decision that drops it | nobody needs the set any more | the reason recorded, and the data deleted or named for deletion |
| Correct | the agent | the description is wrong or lacks something, such as a fault found in use, while the data stay as they are | the description corrected, and those who used the version told what it means for them |
| Take out | the agent, or a job that is set for it | samples may no longer be held, such as when their time is over or the one they belong to asks for it | the samples deleted from each version, part and copy that holds them, and the number and the day entered under How it came to be, so that later results are not compared as if nothing were missing, and What to mind corrected where a kind of sample has become rare or gone |
| Replace | the agent | a later version is released | the later version named below the title, and those who use the version told |
| Withdraw | whoever answers for the data; the agent, who records it | the version does harm where it is used, such as by wrong labels, by test samples among the training data or by data that must not be held | the version marked and closed to use, the models made from it named, and it is decided what becomes of each |
| Delete | the agent, by the date or the event the description names, or on the decision of whoever answers for the data | neither a use nor a rule needs the data any more | the data and their copies gone, and the day, the way and what is still left, such as in a backup, entered below the title |

Where data are deleted that a model was made from, say whether the model can still give them away, and ask whoever answers for the data what becomes of it.

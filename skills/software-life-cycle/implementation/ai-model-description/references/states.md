# States of the description

## States

The states below belong to the description of a version of the model.

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    [*] --> Draft: Revise
    Draft --> Released: Release
    Draft --> Dropped: Drop
    Released --> Released: Correct
    Released --> OutOfUse: Take out of use
    OutOfUse --> Released: Take back
    OutOfUse --> OutOfUse: Correct
    Released --> Withdrawn: Withdraw
    OutOfUse --> Withdrawn: Withdraw
    Withdrawn --> Withdrawn: Correct
    OutOfUse --> Disposed: Dispose
    Withdrawn --> Disposed: Dispose
    Dropped --> Disposed: Dispose
    Disposed --> [*]
    OutOfUse: Out of use
    Disposed: Disposed of
```

| State | The version of the model |
|---|---|
| Draft | is being built or chosen, and each experiment is entered as it is made; or is in use already, and is being described |
| Released | can be used as its description says, and is no longer changed |
| Out of use | is not used any longer, and is kept so that one can go back to it or explain its answers |
| Withdrawn | must not be used any longer, and the reason stands in the description |
| Dropped | was given up before it was released, and its experiments can still be read |
| Disposed of | is no longer kept, nor is its description, as nobody can ask about it any more |

## Transitions

Move the description of a version between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | work on a model begins, or a model is in use and nobody has described it | a draft holding the use, what is required of the model and the first experiment, or, for a model in use, what is found out about it |
| Revise | the agent | something that has a say in the answers is to be changed after the release, such as by a new training, another prompt or a version the provider changes to | a draft for a new version that names what is different and why; the former one stays as it is |
| Release | whoever answers for the model; the agent, who records it | the version is chosen and tested, and the draft passes the checks of `SKILL.md` | the description fixed under the same version as the model and kept with it, and those who test it further, put it into use or watch it told |
| Drop | the agent, on the decision that drops it | the work on the version is given up, or none of what was tried is good enough | the reason recorded, and the experiments left where the next one who tries can find them |
| Correct | the agent | the description is wrong or lacks something, or something the model was built from proves wrong, is withdrawn or is deleted, while the model stays as it is | the correction entered with its day, and those who rely on the model told; where it puts the model in question, whoever answers for it asked whether it stays in use |
| Take out of use | the agent | another version has taken its place, or its use has ended | the end and what takes its place named below the title, and all that is needed to go back to it kept |
| Take back | whoever answers for the model; the agent, who records it | a later version does worse, and this one is to be used again | checked that its limits, its data and its terms still permit the use, and the day and the reason entered |
| Withdraw | whoever answers for the model; the agent, who records it | the version does harm, or may not or can not be used any longer, such as by data that must not have been in it or by the end of the provider's version | the version marked and closed to use, those who rely on it told what takes its place, and it is decided what becomes of the answers it has given |
| Dispose | the agent, by the time the project sets for it | nobody can ask about its answers any more, and no version in use was built from it | the model and its description removed, and what its experiments still teach passed on |

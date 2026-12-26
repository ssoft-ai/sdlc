---
name: ai-model-description
description: Forms and keeps the AI model description - how an AI model was built and what it can do, with the algorithm or the provider's model and why it was chosen, its data and settings, the experiments and what they showed, its test results, its limits, what it is for and not for and how it is built or called again -, for a trained model, a set of rules or a prompted language model, such as a model card, an experiment log, a page beside the training script or some lines about a prompt, what it holds, its states, how it is checked, and an example. Use when a model is trained, tuned, prompted, chosen, replaced or withdrawn; when an experiment on a model or a trial of it is written down; when it is asked how a model was made, why this one was preferred, what was tried already or whether it fits another use; when nobody has described a model in use. Not for what a model has to know of its field, for what its data hold, for how it does in use, for the verdict of its test, nor for the design of the software around it.
metadata:
  sdlc-refines: implementation
  sdlc-level: work-product
---

# AI model description

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `implementation` for its work product, the AI model description - "the description" below: how a version of a model came to be as it is, and what one has to know to use it rightly.
A model is a machine learning model, a heuristic model or the model of a provider that is called with or without a prompt.
It takes the form the project defines, such as a file beside the training script, a page or the fields a store of models provides.
What a script or a tool for experiments records by itself, such as the settings and the values of each run, belongs to the description and is not written again.
The documentation of the experiments belongs to it, those that led to no model included.
The data set description, the acquired knowledge, the verification report and the validation log are other work products.
The terms and the tasks of `implementation` apply to it; the rules below add what concerns the description itself.

## Before the work

1. Where the rules of `implementation` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The description lets those who work on a model build on what was tried instead of trying it again, lets an answer be followed back to the version, the data and the decisions behind it, and lets others judge whether the model fits their use.
It serves the outcome model building documented.
It is read by those who test, watch, change or take over the model, by whoever decides on it, and by those who have to explain an answer of it later.

## Content

Hold in the description each element below whose condition holds, complete as its last column states.
For a prompt or a few rules, some lines beside them are enough, where each element whose condition holds stands in them.
Where another work product holds an element, refer to it by its version, and state what follows from it for the model.
Where the description was made afterwards, or a provider does not tell how its model was built, say of each element that is not known that it is not known, and where it was looked for.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the name and the version of the model, so that it can be told from every other, such as by a tag or a digest; the date and the state of the description |
| Parts | always | each part that has a say in the answer, such as the weights, the rules, the prompt, a threshold or a rule before or after the model, with its version and where it lies |
| Use | always | the task it was built for and who relies on its answers; what it takes in, what it gives out and what that means; and what it must not be used for |
| Kind | always | the kind of model and its algorithm or its method; for the model of a provider, the provider, and the name and the version it gives, or that it gives none |
| Choice | always | why this model was preferred, what else was weighed and why it was not taken, or that nothing else was, who decided it and when |
| Data | the model was trained, tuned, chosen or tested on data, or examples were put into its prompt | each set with its version and its part, and what it was used for |
| Knowledge | knowledge of the field went into the rules or the prompt, or guided the choice of the data | the version of the acquired knowledge or another source, how it was put into the model, and what of it was left out |
| Starting model | the model was built from another one | which, in which version, where it comes from and on which terms, what is known of the data it was trained on, and what was changed in it |
| Settings | values are set before the model is built or called, such as hyperparameters, a threshold or the parameters of a call | each value that bears on the result, and how it was found, such as by a search with its range and its measure |
| Experiments | something was tried on the way to the model | each with its day, the question, what was changed, the data, the result and what was concluded, those that failed among them; attempts of a kind may share a line |
| Results | always | what the model reached in its test, held against what is required of it, with the version, the data, the number of cases, the day and the settings; where it does better or worse, such as by kind of case; and how sure the values are |
| Way to an answer | always | how one tells which version gave an answer, how far one can tell why and by which means, and what is done where one cannot |
| Limits | always | where the model is known to err or was not tried, whom that harms and how, and what is done about it, such as a rule before it or a person who looks at the answer |
| Building again | always | what is needed to build the model or to call it again, such as the scripts, the environment, the machine, the access and the time; whether the same comes out; and what can put an end to it, such as data that are deleted or a version the provider ends |
| Running | always | where the model runs or is called, and what an answer takes in time and money, and in memory where the project runs it itself; and, where it runs in another form than it was built in, how it was shown to answer alike |
| Sensitive data | data on people or secrets went into the model or go to it in use | whether the model can give them away and how that was checked, where the inputs go, and who may have the model |
| Learning in use | the model goes on learning in use | from what, how often and within which bounds, and how the state it is in at a given time can be told |
| Responsible | always | who built the model, who answers for it, and whom one tells of an error |
| Differences | an earlier version exists | what was changed and why, and both results on the same data, or why there are none |
| Corrections | the description was changed after its release | what, when and why |
| End | the version was taken out of use, withdrawn or dropped | when and why, what takes its place, and what became of its files and of what relied on it |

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
| Release | whoever answers for the model; the agent, who records it | the version is chosen and tested, and the draft passes the checks below | the description fixed under the same version as the model and kept with it, and those who test it further, put it into use or watch it told |
| Drop | the agent, on the decision that drops it | the work on the version is given up, or none of what was tried is good enough | the reason recorded, and the experiments left where the next one who tries can find them |
| Correct | the agent | the description is wrong or lacks something, or something the model was built from proves wrong, is withdrawn or is deleted, while the model stays as it is | the correction entered with its day, and those who rely on the model told; where it puts the model in question, whoever answers for it asked whether it stays in use |
| Take out of use | the agent | another version has taken its place, or its use has ended | End filled in, and all that is needed to go back to it kept |
| Take back | whoever answers for the model; the agent, who records it | a later version does worse, and this one is to be used again | checked that its limits, its data and its terms still permit the use, and the day and the reason entered |
| Withdraw | whoever answers for the model; the agent, who records it | the version does harm, or may not or can not be used any longer, such as by data that must not have been in it or by the end of the provider's version | the version marked and closed to use, those who rely on it told what takes its place, and it is decided what becomes of the answers it has given |
| Dispose | the agent, by the time the project sets for it | nobody can ask about its answers any more, and no version in use was built from it | the model and its description removed, and what its experiments still teach passed on |

## Work

Do the work on the description by the tasks of `implementation`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Tried already | Before an experiment, look through those recorded for this model and for similar ones, and make it only where they leave the question open |
| While it runs | Enter an experiment when it is made, and the reason of a choice when it is taken |
| What failed too | Enter an experiment that brought nothing in the same way as one that did, as the next one would otherwise try it again |
| From the files | Take the settings, the versions and the values from the scripts, the logs and the files, not from memory or from the plan |
| Alike or not | Compare the results of experiments only where they come from the same data by the same measure, and say where they do not |
| Seen before | Say of a result whether its data had a part in training, tuning or choosing the model or in its prompt, and do not give it as the result of a test where they had |
| What the test does not show | State beside a result what follows from it for the use and what does not, such as where the cases of the test are easier or other than those in use |
| What a provider does not say | Where a provider does not say how its model was built, do not fill the gap with a guess or with what the model says of itself |
| Changed means another version | Do not change a part that has a say in the answers under the name of a released version |
| How was it made | Answer such a question from the description with the version; where it does not say, say that it is not known, and what would tell |
| Fit for another use | Where a model is to be used for something else, hold its use, its results, its limits and its terms against the new use, and have it tried on cases of that use before you say yes |
| No sample with a person in it | Show no real person, secret or address in the description or its examples |

## Checks

Check the description by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the description, complete as Content states |
| Same as in use | Compare the version, the settings, the rules and the prompt with those of the model that answers |
| Built again | Build or call the model as Building again says, and check that it answers alike |
| Results hold | Work out some results anew from the answers of the test |
| Test kept apart | Check that no case of the test had a part in building or choosing the model, or that the description says so |
| Nothing left out | Look through the logs and the history of the scripts for experiments that do not stand in the description |
| Choice follows | Check that the reasons for the choice follow from the experiments and from what is required |
| Limits named | Check that the wrong answers known from the test and from use show under Limits |
| Usable by a stranger | Have someone who did not build the model, or an agent with the description alone, say what it may be used for and how one goes on working on it |

## Relations

| Work product | Relation to the description |
|---|---|
| the requirements specification | says what the model has to do and how well |
| the data set description | says what the data are like and how they came to be; the description says what they were used for in the model |
| the acquired knowledge | holds what the model has to know of its field, with its sources |
| the source code | holds the scripts that build the model, its rules and its prompt |
| the decision record | holds the choice of a model with the alternatives, where the project records it apart; the description gives the reason in short |
| the verification report | says whether a version meets its requirements; the description takes the results from it and says what they mean for the use |
| the validation log | tells how the model does in use; a limit that shows there is entered in the description |
| the analysis report | answers a question that goes beyond the model, such as whether a model is worth having or what the data show |
| the architecture description; the software design description | describe the software the model is a part of |
| the configuration record | holds the versions of the model, of its description and of the data it was trained on |
| the product release information | tells the users of the product what a new version of the model changes for them |
| the asset specification | offers the model to other projects, and refers to the description |
| the knowledge management record | holds what the experiments taught for other models too |
| the contract | holds the terms of a provider |
| the risk record | follows a risk that comes from a limit of the model |
| the change request; the problem report | ask for a change of the model, or tell of a wrong answer |

## Example

Where you form the description and the project sets no form of its own, read `references/example.md` and follow its form.

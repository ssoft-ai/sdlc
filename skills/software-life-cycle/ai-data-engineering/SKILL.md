---
name: ai-data-engineering
description: Provides the data an AI model is trained, tuned and tested on - which data it needs, where they come from, labelling, checking, cleaning, splitting, describing and deleting them. Use when a data set, or examples to fine-tune or evaluate a language model, are collected, labelled, checked, such as for gaps or bias, cleaned, augmented, split or refreshed; when features are made; when a model does worse in use than in its tests and its data are suspected; when it is asked where a data set comes from; when data on people are to go into a data set, or data are to be deleted. Not for drawing knowledge out of experts, for training or tuning the model, for watching a model in use, nor for the test data of software without a model.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# AI data engineering

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the AI data engineering process of an AI system: the data its models are built and tested with are fit for that use, and it stays known where they come from.
Follow the organization's policy and procedures for this process, where the organization has set them.

For a heuristic model, the data serve its testing and the knowledge it is built from; leave out what concerns training.
You may leave out a step of this skill whose result the project already holds or whose subject the work does not touch.
Where the data combine kinds, such as speech, images and sensor readings, carry the data of each kind through the steps.
You may draw on the practices of the field for processing such data and for designing and deploying a system that uses them.

| Term | Meaning |
|---|---|
| sample | a case the data hold, such as a picture, a row of a table or a question with its answer |
| training data | the data a machine learning model learns from |
| validation data | the data on which the hyperparameters of a model are tuned and the best of the candidate models is chosen |
| test data | the data that show whether the chosen model works on cases it has not learned from |
| data requirements | what the project has recorded on the data a model needs, such as a few lines in an issue |
| data set description | what the project has recorded on a data set: what it is for, where it comes from and what was done with it |

Leave these to another process:

| Act | Process |
|---|---|
| knowledge is drawn out of experts or publications | knowledge acquisition |
| data are ordered, bought or taken in from outside the project | acquisition |
| a model is trained or tuned | implementation; for a model in use, maintenance |
| a model is tested on the data | verification |
| a model in use is watched for whether it still works | continuous validation |

## Before the work

1. Where the rules of `software-life-cycle` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| samples are given the output the model is to produce for them, such as a class or an answer, by people, by a tool or by you | `references/labelling.md` | Collection |
| the data concern people, or hold something not everyone may see, such as personal data or a secret, or the model decides on people | `references/sensitive-data.md` | any step |
| data are brought up to date, or what they show changes over time, such as the behaviour of users, the surroundings of the system or its requirements | `references/changing-data.md` | Collection; Deletion |
| the inputs of a machine learning model are chosen or derived from the data as features | `references/features.md` | Preparation |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Finding and getting the data

Outcomes served: data identified, test data prepared, multimodal data managed.

| Step | What the agent does |
|---|---|
| Need | Identify the data the model needs, from its requirements and those on its data, such as their protection |
| Samples | Look at samples of the data before you arrange to get them |
| Data requirements | Record in the data requirements the data and the data sets needed, the requirement each serves and what the samples showed |
| Collection | Collect or select the data, such as from an existing store, by recording what goes on, or by staging the events the model has to handle |
| Pairs | You should collect them so that inputs of the model stand with the outputs it is to give for them |
| Data not at hand | Pass the data requirements to the acquisition process for data the project does not hold and cannot collect itself |
| Another source for tests | You should take the test data from another source than the training data, so that a test shows whether the model has learned more than the peculiarities of a source |
| As obtained | Keep the data as you obtained them, apart from what may not be held, and work on a copy |

## Looking into the data

Outcomes served: data identified, data prepared for analysis, training data prepared, test data prepared.

| Step | What the agent does |
|---|---|
| Readable form | Prepare the data so that a person can look through them, such as in a table, a chart or a selection of samples |
| Analysis | Analyse the data to understand the domain, the problem and the questions they raise |
| Further needs | Take up what the analysis shows the model to need beyond them, such as other data or other processing |
| Quality | Find the faults of the data before you choose, clean or correct them, such as gaps, wrong values, duplicates and wrong labels |
| Amount | Check that there are enough samples for the model |
| Error | Check that the error of the data stays within the limits the model can bear |
| Variety | Check that the data are varied enough to stand for those the model will meet in use |
| Distribution | You should have the training data distributed as the data the model will meet in use |
| Borderline cases | Take into the training data the borderline cases the model has to handle |
| Bias | Check the data for bias, such as from the choices of those who collected or labelled them |
| Poisoning | Check whether someone could have changed, deleted or added data to influence the model |
| Shortfall | Where the data fall short, present to the user what this means for the model and what can be done about it |
| Repeated checks | You should repeat the checks for as long as the data are used |
| Automated checks | You should automate them, so that the automation also documents them |
| Results | Record what was found in the analysis report, and pass it to the processes that build the model or gather its knowledge |
| Quality record | You should pass the results on the quality of the data to the quality assurance process |
| Risks | You should pass the risks the data raise to the risk management process |

## Preparing the data

Outcomes served: training data prepared, test data prepared, automated processes identified.

| Step | What the agent does |
|---|---|
| Division | Where data are to serve several uses, divide them into training data, test data and, where the model is tuned or chosen among candidates, validation data, before you work out a value over them or derive samples from them |
| Kept apart | Let nothing of one of these data sets get into another, such as a sample, another sample of the same case or a value computed over all of them |
| Preparation | Prepare the data by the operations the model needs, such as extraction, merging, cleaning, correction, transformation, encoding and the handling of missing values |
| Filtering | Remove data that do not help the model, such as outliers that mislead it, more samples than it needs, or data that bring in a bias |
| More samples | You may derive further samples from those at hand, such as by turning images, for a better model or for more tests |
| Form | Bring the data into the form and the values the model takes |
| By a script | You should prepare the data by a script that can be run again rather than by hand |
| Script tested | You should test the preparation, by automated tests where it is automated |
| Automated processes | Identify each automated process that extracts, transforms or loads the data |
| Passing on | Make each data set available where the model is trained, tuned or tested, in the format it takes there |

## Describing, keeping and deleting the data

Outcomes served: artifacts prepared, data deleted.

| Step | What the agent does |
|---|---|
| Data set description | Record each data set in a data set description when you make it, and change the description with the data set |
| Origin | State in it where the data first came from, such as a model or an agent that made them up, who owns them, and why and on what grounds they were made and collected |
| Influences | State in it the people, the organizations, the systems and the processes that influenced the data |
| History | State in it how the data were processed, changed, stored and moved, with the automated processes and the scripts that did it, so that an error can be followed back to its origin |
| Generated metadata | You may have a generative model write metadata from the patterns it finds in operational data |
| Configuration | Place the data sets, their descriptions and the scripts under configuration management |
| Deletion | Delete data in time, once neither a use, such as returning to an earlier version of the model, nor a rule requires keeping them |
| Deadline | Delete them no later than the date a rule that binds them sets |
| Copies | Name the copies of the data and what was made from them, such as another data set or a model, and propose what becomes of each |

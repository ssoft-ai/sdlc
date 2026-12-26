---
name: review-plan
description: Forms and keeps the review plan - which reviews are held of what, when, against which criteria, by whom, how each begins, goes and ends, how much time it takes and what is recorded -, for the technical reviews of a project, its management reviews and the reviews of its quality, such as a table of the reviews on the way to a release, a schedule of design, code or gate reviews or the page that says how a team prepares its reviews, what it holds, its states, how it is checked, and an example. Use when reviews are set up, scheduled, moved or left out; when reviewers are to be found, or it is asked who reviews what, how they prepare and when a review may begin or is passed; when the figures of reviews, such as hours and findings, are to be collected. Not for carrying out a review, for the minutes of one, for a meeting that judges nothing, for audits by someone independent, for planning tests, nor for the way every single change is reviewed.
metadata:
  sdlc-refines: verification
  sdlc-level: work-product
---

# Review plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `verification` for its work product, the review plan - "the plan" below: which reviews are held of the products, the progress and the quality of what it covers, and how.
It takes the form the project defines, such as a table in the project plan, a section of the quality plan, milestones in the tracker or a page of its own.
It is the same work product whichever process sets the review: the technical reviews of `verification`, the management reviews by which a project is steered, and the reviews of quality.
A review every change goes through belongs to the rules for contributors or to the description of that process; the plan names it at most.
The agenda of a single review stands in its invitation, and what came of it in the review minutes.
The terms and the tasks of `verification` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `verification` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan sees to it that what matters is looked at by the right people while it can still be changed, and that everyone knows when they are needed.
It serves the outcome technical reviews held, and for the other reviews the outcomes of the process that holds them.
It is read by those who review, by those whose work is reviewed, by whoever steers the project and by those who rely on a review having taken place.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
What holds for every review stands once, above the reviews.
In the answer to a question about a review, give its date, its people and what has to be there before it begins.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what the plan covers, such as a project or a release, its version or date with its state, who keeps it, and who decided on it |
| Aim | always | what the reviews are to find or to settle, and which risks they are held for |
| Reviews | always | each review with what is reviewed, down to its part or its version once fixed, and its kind, such as technical, management or quality |
| Dates | always | for each review its date, or the event it follows, and by when its findings have to be dealt with; for one that returns, its interval |
| Persons | always | for each review who leads, who reviews, who presents the work and who writes down, with what each has to do; and who decides on the result |
| Knowledge needed | a review calls for knowledge not everyone has | what the reviewers have to know, and who has it, someone from outside included |
| Criteria | always | for each review what the work is measured by, such as a list of questions, requirements or a standard, by version |
| Beginning | always | for each review what has to be there before it begins, such as the material by a certain day |
| End | always | for each review when it is over, which results it can have, and what comes out of it, such as a decision, a baseline or a task |
| Way of reviewing | always | how a review goes, such as each alone in writing or together in a meeting, and how long it lasts |
| Preparation | always | how much time a reviewer needs beforehand, and when they get the material |
| Means | a review needs something not at hand | what, such as a room, a tool, an access or money, and who provides it |
| Records | always | what is kept of each review, where, and who gets it |
| Figures | the reviews are to be compared or improved | what is counted, such as the hours, the findings by their weight and the days to their correction, where it is kept, and what is done with it |
| Findings | always | how a finding is weighed, who corrects it, and who sees that it is done |
| Left out | a reader would expect a review that is not held | which, and why |
| Missed | always | what is done when somebody cannot come, the material is late or the work is not ready |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    InForce --> Completed: Complete
    Draft --> Dropped: Drop
    InForce --> Dropped: Drop
    Completed --> [*]
    Dropped --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being written; nobody has to keep a day free by it |
| In force | is what the reviews are held by, and shows which have been |
| Completed | has no review left to be held, and is kept with the figures as long as the project keeps its plans |
| Dropped | is not followed any more, as the work ended early or another plan took its place, with the reason |

## Transitions

Move a plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | work begins whose results have to be judged before they are built on, or somebody asks which reviews are held | a draft holding the elements known, with a proposal for each review |
| Put in force | the party that decides on the work the plan covers; the agent, who records it | the draft passes the checks below, and each person named has agreed to their days | the decision with its date, and the days with those who take part |
| Revise | the agent for a date within what was decided; the party that decides, for a review added, left out or given to others | the work or a date moves, a reviewer falls out, a risk comes up, or somebody asks for a review that is not planned | the change with its reason, and those told whom it concerns |
| Complete | the agent | the last review was held or left out | for each review its result or the reason it was left out, findings still open passed to those who follow them, and the figures looked at |
| Drop | the party that decides on the work; the agent, who records it | the work is given up, or its reviews are planned elsewhere | the reason, the days given back, and findings still open passed on |

## Work

Do the work on the plan by the tasks of `verification`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| By the risk | Plan a review where a fault would be costly and can be seen by reading, and leave to tests and tools what they find better |
| In time | Set each review before the point from which its findings would be expensive, such as before others build on the work |
| Not one's own | Have nobody review what they made themselves, and nobody decide alone on the result of their own work |
| Few and fit | Name for each review the few who can judge the matter, and tell the others the result |
| Agreed days | Ask each reviewer before you enter them, with the hours it takes them |
| Room after it | Leave time between a review and the next step for correcting what it finds |
| Parts | Divide a large work into reviews that can be prepared at a sitting |
| Held or not | Enter with each review that it was held, moved or left out, as soon as it is known |
| Without the material | Where what has to be there before the review is missing, move the review rather than hold it without |
| Management and matter apart | You should keep a review of the progress apart from a review of the matter, as nobody tells of faults freely where dates are at stake |
| Extent | You may keep the plan of a small team to a table in the project plan |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Covers the risks | Check that each great risk of the work which reading can show is met by a review |
| Agreed | Check that each person named knows of it and has the time on that day |
| Can still change it | Check that what is reviewed can still be changed at the date of its review |
| Told apart | Check for each review that one can tell from the plan whether it may begin and whether it has been passed |
| Same dates | Check the dates against the project plan and the release plan |

## Relations

| Work product | Relation to the plan |
|---|---|
| the verification plan | says how the requirements are shown to be met, by tests, analyses and reviews; the plan holds the days, the people and the course of the reviews |
| the project plan | sets the dates of the work the reviews judge, and can hold the plan |
| the quality plan | says what every piece of work is checked for, and may ask for a review |
| the audit plan | plans the audits, by someone who stands apart from the work |
| the review minutes | record a review held, its findings and its decision |
| the meeting minutes | record a meeting in which no work is judged |
| the corrective action register | can hold what is to be done after a review |
| the measurement report | can draw on the figures of the reviews |
| the process description | says how the review of every single change goes |
| the product release approval record | records the decision a last review can prepare |

## Example

Where you form the plan and the project sets no form of its own, read `references/example.md` and follow its form.

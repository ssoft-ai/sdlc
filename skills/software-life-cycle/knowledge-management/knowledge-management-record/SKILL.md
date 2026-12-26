---
name: knowledge-management-record
description: Forms and keeps a knowledge management record, or knowledge item - something people have learned, where it applies and how to use it -, such as a lesson learned, a tip, a how-we-solved-it note, a known pitfall, a pattern or an entry of a knowledge base, a memory file or a page on know-how, what it holds, its states, how it is checked, and an example. Use when a lesson, a finding from a trial or a trick of the trade is written down, corrected or withdrawn; when notes of a retrospective or an outage are to be kept for later; when a knowledge base is put in order. Not for the account of what happened in an outage, a decision with its reasons, a rule everyone has to follow, a problem to be solved, what an AI model has to know of its field, or the documentation of a product.
metadata:
  sdlc-refines: knowledge-management
  sdlc-level: work-product
---

# Knowledge management record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `knowledge-management` for its work product, the knowledge management record - "the record" below: a piece of experience in a form others can apply; also called a knowledge item or a lesson learned.
It takes the form the project keeps such things in, such as an entry of a list, a page, a file in the repository or a note an agent reads.
The decision record, the problem report, the coding standard and the user documentation are other work products.
The terms and the tasks of `knowledge-management` apply to it; the rules below add what concerns the record itself.

## Before the work

1. Where the rules of `knowledge-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The record saves someone who was not there the time or the harm it took to learn this.
It serves the outcomes knowledge developed and knowledge available.
It is read by someone in the middle of other work, who has not looked for it by its title.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
For most records, a few sentences are enough.
In a list, what is the same for all entries stands once at its head.

| Element | Required where | Complete when it holds |
|---|---|---|
| Title | always | the matter in the words one would search for it by, or what one learns |
| Knowledge | always | what was learned, in a form that can be acted on |
| Applicability | always | where it holds, such as for which versions, conditions or kinds of work, and where it does not |
| Use | always | what to do with it, and how one recognizes the case where that is not plain |
| Grounds | always | how it is known, such as the event, the trial or the person, with the reference; and how sure it is |
| Reason | it is known why it is so | why, as far as it helps to judge a new case |
| Cost | one could be tempted to leave it aside | what happened or can happen without it |
| Date | always | when it was learned or last found to hold |
| Responsible | the history of its place does not show it | who recorded it or answers for it |
| Contact | someone knows more than the record tells | who |
| Classification | the records are sorted | the class, the field or the tags |
| Expiry | something is known to end it, such as a fixed fault or a new version | what ends it |
| References | something else is needed to apply it, or a rule or an issue came of it | the reference |
| Access | not everyone may read it | who may |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Shared: Share
    Draft --> Dropped: Drop
    Shared --> Shared: Confirm
    Shared --> Shared: Correct
    Shared --> Withdrawn: Withdraw
    Dropped --> [*]
    Withdrawn --> [*]
```

| State | The record |
|---|---|
| Draft | is being formed, and is not to be relied on |
| Shared | is there for others to apply |
| Dropped | turned out not to be worth keeping |
| Withdrawn | no longer holds or has gone into something else, and is removed, or kept with a word on what replaced it |

## Transitions

Move a record between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | something was learned that others can use, or the user asks for it to be kept | a draft holding the elements known |
| Share | the agent; whoever keeps the knowledge base, where the project has it decided | the draft passes the checks below | the record stands where those who need it come past, and those who can use it now are told |
| Drop | the agent, on the word of the user where the user asked for it | it is known already, obvious or of use to no one | nothing is left that looks like a record |
| Confirm | whoever applies it or looks it through | it was found to hold | the date brought up to date |
| Correct | the agent | it was found wrong, incomplete or hard to apply | the record corrected in place, and those who may have acted on what was wrong told |
| Withdraw | the agent, who names it to the one who keeps the records; a removal that cannot be undone, on the decision of that one | it no longer holds, its cause is gone, or a rule, a check or a change of the product has taken its place | the record removed or marked, and references to it brought in line |

## Work

Do the work on the record by the tasks of `knowledge-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Something better | You should ask first whether a change of the product, a check or a rule makes the knowledge needless, and propose that |
| While it is fresh | You should write it down as soon as it is learned |
| One matter | Keep a record to a matter that can be found, corrected and withdrawn by itself |
| The next case | Write it for the next case of its kind, not as the story of the last |
| Words of the search | Use the words, the message or the symptom one has before one knows the cause |
| No blame | Leave out who made the mistake |
| Nothing secret | Leave out passwords, keys and what tells of a person or a customer without need |
| Many at once | Where a whole collection is put in order, join what says the same and list what you would withdraw before you do |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| Can be applied | Check that someone who was not there can tell from the record alone what to do and when |
| Limits | Check that it claims no more than its grounds show |
| Only once | Check that no other record says the same or the opposite |
| Found | Check that a search by the symptom or a look at the usual place leads to it |
| Fits its place | Check that anyone who can read the place may know what the record holds |

## Relations

| Work product | Relation to the record |
|---|---|
| the problem report; the incident report | tell of the event the record was learned from |
| the decision record | tells what was decided and why; the record tells what was learned |
| the AI model description | holds the experiments on a model; the record holds what they taught for others too |
| the coding standard; the life cycle policy and procedure | take in what is to be followed by everyone |
| the process improvement report | tells whether a change of the work has helped |
| the implementation procedure; the maintenance procedure; the product operation guide | take in what belongs to a step of theirs |
| the asset management plan | says how the records are sorted, kept and withdrawn, where the organization has set it |
| the training documentation | teaches what the record tells |

## Example

Where you form the record and the project sets no form of its own, read `references/example.md` and follow its form.

---
name: information-management
description: Keeps a project's information - documents, READMEs, wiki pages, records, issues - true, current, open to those who need it and closed to others, and removed when no longer needed. Use when a document or a page is written, corrected, approved, checked for whether it is still true, shared, archived or deleted; when an issue or a ticket of a tracker is written, split, labelled or closed; when it is asked who may read something or how a project keeps its documentation; when a password or personal data stands in a document.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Information management

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `software-life-cycle` for the information management process: the information of the project reaches those it is for, valid, complete and current, during the life cycle and after it.
Follow the organization's policy and procedures for information management, where the organization has set them.

| Term | Meaning |
|---|---|
| information item | a body of information kept for people under its own name, such as a document, a record, a page or an issue; what you tell the user becomes one once it is placed where the project keeps information |
| information management plan | what the project has recorded on the information items it keeps: which, where, in what form, for whom, who approves them and how long they are kept, such as in its rules for contributors |
| restricted information | information some may not see, such as a password, personal data or what an agreement protects |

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
| how the project keeps its information is set or changed, such as "set up how we keep our documentation", or a kind of item it does not have yet is introduced | `references/planning.md` | Plan in force |
| information goes to readers it did not reach before, such as by a publication or a changed access, or it is asked who may read it | `references/distribution.md` | Restricted information |
| items are archived, deleted so that they cannot be had back, moved to another place or format, or reviewed as a whole | `references/storage.md` | Still true; What still holds |
| an item that stands as a document of its own, such as a plan, a procedure, a report, a description or a specification, is formed or its structure is changed | `references/documents.md` | Form |
| an item of a tracker, such as an issue or a ticket, is written or changed | `references/tracker-items.md` | Form |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Restricted information |
| the outcomes of the process are checked, assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

## Writing or changing an item

Outcomes served: information handled, status recorded, information available.

You may leave out a step of this skill whose result the project already holds or whose subject the work does not touch.

| Step | What the agent does |
|---|---|
| Plan in force | Follow what the information management plan sets for the item, such as its place, its form and its approval |
| Place | Where the project names no place for the item, propose one with the output of the work |
| Items made wrong | Find the items your work makes wrong, such as a page describing changed code |
| Their update | Update them in the same work, or name to the user those whose update goes beyond it |
| Reader | Write so that a reader of the item who knows nothing of the conversation behind it understands it |
| Form | Where the project sets no form for the item, follow the form of the items beside it |
| Facts | Rest a statement of fact on a named source or on what you have seen in the project |
| Unchecked statements | Mark a statement you have not checked, or an assumption, as such |
| Source material | Confirm where the source material of an item comes from |
| Content of others | Use content of others, such as a text or an image, only where a record shows the right to use it |
| Passing details | You should name, in place of a detail the next change makes wrong, such as a number of tests, where it is found |
| Restricted information | Put no restricted information into an item that someone who may not see it can read, without a decision on that disclosure |
| Marking | Mark an item that holds restricted information as such |
| Controlled item | Change an item under configuration management by the configuration management process |
| Check | Before you present the item, check its form, its content and its wording against its sources and the plan in force |
| Checking by others | You should have an item others will act on without you, such as a manual, verified and validated with its readers by the verification and validation processes |
| Approval | Where the project requires an approval, have the party it names, or the user where it names none, approve the item before it comes into force |
| Own item | Do not approve an item you wrote |
| Status | Keep visible in the item, in the history of its place, or in the information item register, which version is in force, since when and who approved it |

## Restricted information found

Outcomes served: information handled, information available.

These steps apply where restricted information stands where someone who may not see it can read it.

| Step | What the agent does |
|---|---|
| Report | Tell the user at once where it stands, without repeating it |
| Removal | Remove it from the item, or, where the readers of the item need it there, have the item closed to those who may not see it |
| Secret exposed | Treat a secret others could read, such as a password, as known to them, and propose to replace it |
| Remaining copies | Name to the user the earlier versions and the copies that still hold it |
| Record | Record what was found and what was done about it, without the information itself |

## Checking and removing an item

Outcomes served: information handled, status recorded.

| Step | What the agent does |
|---|---|
| Still true | Compare each statement of the item with what it describes, not with another document |
| Result | Name what holds, what does not and what you could not check |
| What still holds | Before an item is removed, move what is still needed to where its readers will look for it |
| References | Correct the references that lead to the item |
| Kept though outdated | Mark an outdated item that is kept as outdated, and name what takes its place |

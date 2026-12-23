---
name: review-minutes
description: Forms and keeps the review minutes - the record of a review held, such as a technical review, a management review, a joint review, an inspection, a walk-through or a code review -, what they hold, their states from draft through approval and distribution to closure, how they are checked, and a typical form of them. Use when the minutes, notes or record of a review or a review meeting are written, approved, corrected or distributed; when the findings, decisions or action items of a review are recorded or their status is updated; when what the minutes must hold or their state is in question. Not for holding the review, evaluating what it reviews, deciding its outcome or carrying out its action items.
metadata:
  sdlc-refines: verification
  sdlc-level: work-product
---

# Review minutes

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `verification` for its work product, the review minutes - "the minutes" below: the record of a review held - a process or a meeting in which work products, a service, an activity or a process are presented to the parties concerned for comment or approval - of whatever kind, such as a technical review, a management review, a joint review of the parties to an agreement, an inspection, a walk-through, a code review or a review meeting of an audit.
They take the form the project keeps the records of its reviews in, such as a document, an entry of the tracker or the comments, threads and approvals of a merge request, where these hold their elements or refer to them.
They are the same work product whatever process holds the review, such as the verification process for a technical review or the project assessment and control process for a management review; the rules of holding the review stay with that process.
The audit report, the acceptance record and the contract review record are other work products.
The terms and the tasks of `verification` apply to the minutes, with those of the process holding the review where another process holds it; the rules below add what concerns the minutes themselves.

## Before the work

1. Where the rules of `verification` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The minutes record a review held, so that the parties concerned are informed of what it evaluated, found and decided, the problems and the risks it finds are carried to their resolution, the action items it assigns are tracked to closure, and the review stands as objective evidence of the evaluation it made.
They serve the outcomes technical reviews held and evidence provided, and the outcomes of the process holding the review where another process holds it.
They are read by the participating and the interested parties of the review, by those who carry out its action items and analyse its results, and by the receivers the process holding the review names for them.

## Content

Hold in the minutes each element below whose condition holds, complete as its last column states.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | an identifier no other review minutes of the project carry, and a title naming the review and what it reviews |
| Review | always | the kind of the review, such as a technical review, a management review, a joint review or an inspection; its date; and where or by what means it is held, such as a meeting or a merge request |
| Objectives | always | what the review is to establish, such as the completeness of a product, its conformance, its readiness for the next planned activity or the progress against the plans |
| Product reviewed | always | each product, service, activity or process reviewed, with its version, where it is versioned, referred to where it is kept |
| Participants | always | each participant present, with the party they represent, their role in the review, such as the leader, the author, a reviewer or the recorder, and the expertise they bring to it |
| Agenda | always | the topics taken up, in their order, as the participating parties agreed them, with the products and the problems each concerns |
| Criteria | always | the scope of the review and what it applies, such as the review criteria, the checklists, the requirements and the standards conformance to which it checks, each referred to where it is recorded |
| Readiness | always | the entry criteria of the review and whether each was met when it began, such as the products ready for review and the material distributed; or the finding that none was set |
| Time spent | always | the time spent preparing for the review and the time spent in it |
| Material | material is presented or distributed for the review | each item, attached or referred to |
| Discussion | always | the main topics discussed, with the alternatives the review examined or recommends |
| Assumptions | an evaluation or a decision of the review rests on an assumption | each assumption, with its basis |
| Evaluation | always | the evaluation the review makes of the status and the conformance of each product or service reviewed against the criteria, and, where the review covers them, of the activities, the plans and the schedule, such as the progress against them, the requirements confirmed or the effectiveness of the management approaches, with the evidence presented for it |
| Findings | always | each deviation, problem and anomaly found, in the order of their priority, with where it lies, the criterion it departs from, its consequence, its severity, and its resolution, or its intended resolution - the remedial or investigative action determined for it - or the grounds of its rejection, referring to the problem report that carries it, where a problem report does; or the finding that none was found |
| Risks | always | each risk the review identifies, referring to where it is passed to risk management; or the finding that none was identified |
| Decisions | the review takes a decision | each decision taken, such as on resources, on the improvement of a product, a service or a process, or on the next activity, with who took it |
| Approvals | the review gives an approval | each approval given, such as of a product, a plan or the readiness for the next planned activity, with who gave it |
| Action items | always | each action item or corrective action assigned, with the task that resolves what it addresses, the party responsible for it, its criteria for closure, its target date of closure and its status, held in the minutes or referred to where it is tracked, such as the corrective action register; or the finding that none is assigned |
| Status | always | the exit criteria of the review and whether each is met; where the review stands - completed, or ended otherwise, such as adjourned or to be held again, with the reason; and the outcome the participating parties agreed, such as the acceptance, the non-acceptance or the conditional acceptance of its results, or a reference to the acceptance record that holds it |
| Recording | always | who recorded the minutes; once they are approved, who approved them and when; once they are distributed, to whom and when, or a reference to the communication record that holds it |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Record
    Draft --> Approved: Approve
    Approved --> Distributed: Distribute
    Distributed --> Distributed: Distribute
    Distributed --> Distributed: Update
    Distributed --> Closed: Close
    Closed --> Closed: Distribute
    Approved --> Draft: Correct
    Distributed --> Draft: Correct
    Closed --> Draft: Correct
    Closed --> [*]
```

| State | The minutes |
|---|---|
| Draft | are being recorded or corrected; their current text is not yet approved as the record of the review |
| Approved | are agreed, by those the transition Approve names, as the record of the review as it was held - an agreement on the record, not an acceptance of what the review evaluated; their approved text is not yet distributed |
| Distributed | are approved and made available to the parties the transition Distribute names; not yet closed |
| Closed | are approved and distributed, and each action item they assign and each problem they hold is closed where it is tracked, or they hold none; kept as a record |

## Transitions

Move the minutes between their states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Record | the agent, or whoever the review names to record it | a review is held - its meeting under way or its comments given, such as in a merge request - and the process holding it records its results in review minutes, such as by the step Review minutes of `verification` | the minutes in the place the project keeps the records of its reviews, with their identification, the review, the product reviewed and the participants |
| Approve | the participating parties of the review, or whoever the rules of the project or of the process holding the review name to approve its minutes, who agree them; the agent, who records the approval | each element whose condition holds stands in the minutes and the checks below pass, and the participating parties' agreement on the outcome of the review, the responsibility for its action items and their criteria for closure is recorded, as the process holding the review requires, such as by the step Agreed outcome of `verification` | who approved the minutes and when, recorded under Recording |
| Distribute | the agent, or whoever the process holding the review names | the minutes are approved, and a party they are to reach has not received them | the approved text made available as the process holding the review requires, such as by the step Distribution of `verification`, to the participating and the interested parties and to the receivers it names for the minutes, a party outside the project as the decision on bringing the minutes to it provides; to whom and when recorded under Recording |
| Update | the agent | an action item, a corrective action or a problem the minutes hold changes its status, and the minutes do not show it yet, such as when the corrective action register shows an action item closed or re-planned or a problem report shows a problem resolved | the change, with its date, recorded against the item, and no other element changed |
| Close | the agent | each action item the minutes assign and each problem they hold is closed where it is tracked, such as in the corrective action register or a problem report, or the minutes hold none | the status of each action item and problem the minutes hold recorded as closed, and the minutes marked closed and kept where the project keeps the records of its reviews |
| Correct | the agent | the minutes are found not to record the review as it was held, such as a decision, an approval, a finding or an action item recorded wrongly or left out | the correction, its reason and who raised it recorded with the minutes, and the approved text kept as the record of the review until the correction is approved |

## Work

Do the work on the minutes by the tasks of `verification`, and of the process holding the review where another process holds it; the steps below add what forming and keeping the minutes need.

| Step | What the agent does |
|---|---|
| Place | Keep the minutes where the project keeps the records of its reviews, such as with the work product reviewed, in the merge request the review is held in or in the tracker |
| State | Where the means the project keeps the minutes in do not show their state, record the state with them |

## Checks

Check the minutes by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the minutes, complete as Content states |
| Fidelity | Check that all the review made or agreed, such as an evaluation, a finding, a decision or an action item, stands in the minutes as it was made or agreed, and that they hold nothing else |

## Relations

| Work product | Relation to the minutes |
|---|---|
| the work product reviewed, such as the source code, a design or a test procedure | is evaluated by the review the minutes record, which name it with its version |
| the review plan | sets the date, the scope and the participants of a review the minutes record |
| the contract | provides for the joint reviews with the other party to the agreement, and sets the standards and the specifications the products are reviewed against |
| the progress report | holds the status of the project that a review evaluates |
| the problem report | carries a problem the review finds into problem resolution, and is referred to under Findings |
| the corrective action register | tracks the action items of the minutes to closure |
| the analysis report | holds the analysis of the minutes: the problems and the risks identified, the resolution proposed and the priority of the actions |
| the acceptance record | holds the evaluation of the adequacy of the review: the acceptance, the non-acceptance or the conditional acceptance of its results |
| the contract review record | holds the results of a review an agreement provides for |
| the decision record | holds a decision the review takes, where the project records it apart |
| the change request | passes a change the review calls for in an accepted output to the process that owns it |
| the communication record | records to whom and when the minutes are made available, where the project records it apart |
| the quality record | may include the minutes, as evidence of the evaluation the review made |
| the audit report | records an audit, whose review meetings the minutes record |

## Example

Where you form the minutes or change their structure and the project sets no form of its own, read `references/example.md` and follow its form.

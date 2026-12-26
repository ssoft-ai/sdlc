---
name: product-release-approval-record
description: Forms and keeps the product release approval record - what was approved for release, for whom, against which criteria with what result, by whom and when -, what it holds, its states from preparation through approval or refusal to revocation, how it is checked, and a typical form of it. Use when a release or a delivery is presented for approval, approved, refused or put on hold; when it is asked whether a version is ready to release, for a go or a no-go on a release, or who released it and on what grounds; when a release checklist is filled in; when an approved release has to change before it goes out. Not for planning a release, for setting its criteria, nor for telling users what it changes.
metadata:
  sdlc-refines: configuration-management
  sdlc-level: work-product
---

# Product release approval record

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `configuration-management` for its work product, the product release approval record - "the record" below: the approval or the refusal of a release, with what it was decided on.
It takes the form the project approves its releases in, such as the approved request that prepares the release, a sign-off in the tracker, a filled release checklist or an approval step of the pipeline.
The release plan, the product release criteria, the product release information, the delivery record and the configuration record are other work products.
The terms and the tasks of `configuration-management` apply to the record; the rules below add what concerns the record itself, in whatever form it takes.

## Before the work

1. Where the rules of `configuration-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The record shows which state was approved to go out, whether it met its criteria, and who decided.
It serves the outcomes status maintained and releases approved.
It is read by those who carry the release out, by the supply process for the delivery, by the transition process, and by those who later ask why a version was released.

## Content

Hold in the record each element below whose condition holds, complete as its last column states.
An element may stand as a reference to where the project holds it, such as the results of the pipeline for the tagged state.

| Element | Required where | Complete when it holds |
|---|---|---|
| Release | always | the product and the release by its identifier, and the exact state the decision is on, such as the tag with its commit or the digest of the package |
| Content | always | what is released or delivered, by its items and their versions, or a reference to the release plan or the baseline that holds them |
| Receiver | always | for whom the release is intended, and the place it goes to, such as a package registry, an environment or the address of the acquirer |
| Release date | always | the date the release may go out, or the period within which the approval holds |
| Criteria | always | each criterion the release is checked against, such as a release or an acceptance criterion, with its result, and the evidence of the result, such as a test report or an audit, or the reason there is none |
| Criteria not met | a criterion is not met, and the release is approved all the same | each, with the reason, its effect on the receivers, and who accepted it |
| Conditions | the approval holds only under a condition, such as an order of rollout or a correction due after the release | each condition, who meets it, and by when |
| Decision | a decision on the release is taken | each decision, such as an approval, a refusal, a hold or a revocation, with who decided, in which role and when; for any but an approval, also the reason and what has to change |
| Other approvals | the agreement or a rule of the project asks for the approval of a further party, such as the acquirer or the owner of the environment | each, with who gave it and when |

## States

```mermaid
stateDiagram-v2
    [*] --> Prepared: Prepare
    Prepared --> Prepared: Prepare
    Prepared --> Approved: Approve
    Prepared --> Refused: Refuse
    Approved --> Revoked: Revoke
    Approved --> [*]
    Refused --> [*]
    Revoked --> [*]
```

| State | The record |
|---|---|
| Prepared | presents a release for the decision |
| Approved | lets the state it names go out, and no other |
| Refused | keeps why the release did not go out |
| Revoked | keeps an approval that no longer lets anything go out, with the reason |

## Transitions

Move the record between its states only by the transitions below.
Where a decision on a Prepared record neither approves nor refuses the release, such as a hold, record it under Decision.
The record stays Prepared.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Prepare | the agent | a release is ready to be checked against its criteria, or a result in a Prepared record is no longer true | every criterion with its result, and the release presented for the decision where none covers it yet |
| Approve | the party that decides on the releases of the project; the agent, who records the decision | the record passes the checks below | the decision recorded, and those who carry out the release informed |
| Refuse | the party that decides on the releases of the project; the agent, who records the decision | the party decides that the release does not go out | the decision recorded with what has to change |
| Revoke | the party that decides on the releases of the project; the agent, who records the decision | a decision ends the approval or puts the approved release on hold, such as after an error found in it, or approves another state in its place | the decision recorded with its reason, and those who carry out the release informed |

## Work

Do the work on the record by the tasks of `configuration-management`; the steps below add what forming and keeping the record need.

| Step | What the agent does |
|---|---|
| No criteria | Where the project sets no release criteria, propose them with the record |
| Same state | Check the criteria on the state presented for approval, not on an earlier one |
| Unchecked | Where a criterion was not checked and can be checked before the release, have it checked before asking for the decision |
| Result | Enter as met only a criterion whose evidence you have seen |
| Not shown | Enter as not met, with the reason, a criterion whose fulfilment is not shown |
| Left to acceptance | Where only the acquirer's acceptance can confirm a criterion, enter it as left to that acceptance instead |
| Unmet | Present each criterion not met with its effect on the receivers, before asking for the decision |
| Decision not taken | Unless the step Standing decision applies, take for the approval only a decision of the deciding party on the state presented, not what merely suggests one, such as its silence, passed checks or the approval of another state |
| Result no longer true | Where a result in an Approved record no longer holds, present it for a decision before anything more goes out |
| Presented again | Where a release is to go out whose record is Refused or Revoked, or whose approval no longer covers it, such as after a change of its content or the end of its period, have it approved in a record of its own |
| Standing decision | Where a rule of the project approves every release that meets its criteria, such as an automated release, refer to that rule as the decision |
| Extent | You should give the record the extent the release needs, such as a line in the request for a corrective release of a library |

## Checks

Check the record by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the record, complete as Content states |
| Same release | Check that the state named in the record is the state that is to go out |
| Evidence | Check that the evidence given for a result opens and shows that result for that state |
| Authority | Check that the party asked for the decision, or that took it, may decide on this release under the rules of the project |

## Relations

| Work product | Relation to the record |
|---|---|
| the release plan | prepares the release and names who approves it; it is carried out once the record is approved |
| the product release criteria | are what the record holds the results of |
| the configuration record | refers to the record at the release and holds the versions of its items |
| the configuration status report | shows which state went out and where it is in use |
| the delivery record | records what was delivered, to whom and when, after the approval |
| the product release information | is published with the approved release |
| the change request | carries a change the release brings, where its Decision places it there |
| the verification results; the validation results | are the evidence of a criterion |
| the decision record | holds a decision the approval rests on, where it is recorded apart |

## Example

Where you form the record or change its structure and the project sets no form of its own, read `references/example.md` and follow its form.

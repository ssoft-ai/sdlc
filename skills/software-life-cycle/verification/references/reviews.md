# Reviewing a work product

A review of a work product is a verification action by inspection, whether a person or an agent holds it, in a meeting, in a merge request or alone.

| Term | Stands for |
|---|---|
| finding | what a review reports of the work product: a deviation from a criterion, or a question the reviewer cannot settle |
| base | the version a change is made from |

## Order of a review

1. Read what the work is for: the need, the request, the requirements.
2. Go through the main use, then through what the requirements forbid, and see how the work answers.
3. Ask whether whoever maintains it finds the place of a likely change and can make it there alone.
4. Only then go through the parts one by one, by the rules below.
5. Weigh each finding: what happens to whom if it stays. Leave out what nobody would notice.

Where the first steps show that the work cannot be used, say so and why, and leave the details for the next version.

## Before the review

- Establish the version reviewed and, for a change, its base, and review that version.
- Where a change is reviewed and the project does not show its base, ask for it.
- Where a change is under version control, review its commits with their messages, the user's edits not committed yet where the request speaks of the user's changes, and the title and the description of its merge request.
- Where what is to be reviewed cannot be read, say so, and review nothing in its place.
- Where a rule of the project on reviews disagrees with a rule of this file, follow the rule of the project.
- Take the criteria from all that the work product has to meet, such as the request it answers, the requirements, the checks its skill sets and the rules of the project.
- Where the request is not named, look for it in what describes the change, such as its description, its commits and the name of its branch.
- Where a change alters the rules it is reviewed by and no decision has set the altered rules, apply the rules as they stand on its base.
- Where a change alters the rules it is reviewed by and no decision has set the altered rules, review them as a part of the change.
- Read the results of the automated checks of the version reviewed.

## What is decided for each item

- Decide for each demand of the request, by the words it was made in, whether the change meets it.
- Decide for each part of the change which demand of the request, or which rule the change has to meet, needs it, and report a part none needs as a finding.
- Decide for each part of the change whether it answers the question of the output it stands in, by the rules of `software-life-cycle` on what each output states.
- Decide for each part of the change made for a particular case whether the rules of `software-life-cycle` on particular cases allow it.
- Decide for each list of cases the change brings whether the list is fixed and, where it is not, whether it shows that.
- Write the decision on each demand of the request with the findings, and any other decision only where it is a finding.
- Report an element as missing only where a reader needs it, or an agreement, a standard or the user asks for it.
- Check that the title and the description of a change state its reason and what it changes, and agree with the change as it stands.
- Read the change whole, with the parts it touches and the parts that depend on them.
- Choose what to look at closely by the risk of the change and by what it touches, such as a public interface, stored data, concurrency, security, a dependency, the build, the documentation, or an empty input, a limit and a path of failure.

## Findings

- Read the request of the change and the item above it as context, not as what is reviewed.
- Report an automated check that failed as a finding to be corrected before the acceptance, or apart from the findings where it fails on the base too.
- Report as a finding what the change brings or breaks.
- Name a defect that stood before the change apart from the findings.
- Where the change breaks a part it does not touch, place the finding at the change that causes it, and name the broken part.
- Confirm each finding by the work product itself, such as by a quotation, the path that leads to the failure or a run.
- Report as a question what is not confirmed, with what depends on the answer.
- State in a finding of a deviation where it lies, the criterion it departs from, what the work product does, what follows from it, and a correction.
- Write in a finding the fact and its figure in place of a judgement, such as the number of passes over the data in place of "slow".
- Give a point that departs from no criterion apart from the findings, as needing no correction.
- Give each finding its severity by its consequence, on the scale of the project, or else say whether it must be corrected before the work product is accepted.
- Take the findings or the review minutes as the record of the defects of a version not yet accepted, in place of a report of its own for each.
- Write a finding about the work product, never about its author.
- Report what was not reviewed.
- Report a review with no finding as such.
- Change nothing in the work product under review, unless the request asks for the corrections too.

## A review again

- Where the work product is reviewed again after a change, review the new version as a whole, unless whoever asks for the review limits it, such as to the corrections made.
- Where the work product is reviewed again after a change, check the outcome of each earlier finding.

## Handing over

- Where someone else is to review your work, give them what the review needs, such as the version, the request in the words it was made in and the criteria, and not your own assessment of it.
- Give the findings to whoever asked for the review.
- Let nothing reach the other participants, such as a finding, a reply or an approval, unless the request or an accepted decision provides for it.
- Before anything reaches the other participants in the user's name, show it to the user and wait for the confirmation.
- Publish on an item only findings on the text the item holds, not on a text from the conversation that can differ from it.
- Mark a finding as settled, such as by resolving its thread, only where the project leaves that to the author of the change or the user asks for it.
- Leave a review the user has begun and not sent as it is.

# Reviewing a work product

A review of a work product is a verification action by inspection, whether a person or an agent holds it, in a meeting, in a merge request or alone.

| Term | Stands for |
|---|---|
| finding | what a review reports of the work product: a deviation from a criterion, or a question the reviewer cannot settle |
| base | the version a change is made from |

## Performing verification

Outcomes served: element verified, evidence provided.

| Step | What the agent does |
|---|---|
| Version | Establish the version reviewed and, for a change, its base, and review that version |
| Unknown base | Where a change is reviewed and the project does not show its base, ask for it |
| Parts of a change | Where a change is under version control, review its commits with their messages, the user's edits not committed yet where the request speaks of the user's changes, and the title and the description of its merge request |
| Handed over | Where someone else is to review your work, give them what the review needs, such as the version, the request in the words it was made in and the criteria, and not your own assessment of it |
| Not readable | Where what is to be reviewed cannot be read, say so, and review nothing in its place |
| Project rules | Where a rule of the project on reviews disagrees with a rule of this file, follow the rule of the project |
| Criteria | Take the criteria from all that the work product has to meet, such as the request it answers, the requirements, the checks its skill sets and the rules of the project |
| Unnamed request | Where the request is not named, look for it in what describes the change, such as its description, its commits and the name of its branch |
| Rules of the base | Where a change alters the rules it is reviewed by and no decision has set the altered rules, apply the rules as they stand on its base |
| Altered rules | Where a change alters the rules it is reviewed by and no decision has set the altered rules, review them as a part of the change |
| Extent | Read the change whole, with the parts it touches and the parts that depend on them |
| Context | Read the request of the change and the item above it as context, not as what is reviewed |
| Focus | Choose what to look at closely by the risk of the change and by what it touches, such as a public interface, stored data, concurrency, security, a dependency, the build, the documentation, or an empty input, a limit and a path of failure |
| Automated checks | Read the results of the automated checks of the version reviewed |
| Failed checks | Report an automated check that failed as a finding to be corrected before the acceptance, or apart from the findings where it fails on the base too |
| Description of the change | Check that the title and the description of a change state its reason and what it changes, and agree with the change as it stands |
| Request met | Decide for each demand of the request, by the words it was made in, whether the change meets it |
| Nothing beyond | Decide for each part of the change which demand of the request, or which rule the change has to meet, needs it, and report a part none needs as a finding |
| Place of statements | Decide for each part of the change whether it answers the question of the output it stands in, by the rules of `software-life-cycle` on what each output states |
| Particular cases | Decide for each part of the change made for a particular case whether the rules of `software-life-cycle` on particular cases allow it |
| Lists of cases | Decide for each list of cases the change brings whether the list is fixed and, where it is not, whether it shows that |
| Decisions on each | Where a step has you decide for each item, write the decision on each with the findings |
| Subject | Report as a finding what the change brings or breaks |
| Earlier defects | Name a defect that stood before the change apart from the findings |
| Broken elsewhere | Where the change breaks a part it does not touch, place the finding at the change that causes it, and name the broken part |
| Confirmation | Confirm each finding by the work product itself, such as by a quotation, the path that leads to the failure or a run |
| Not confirmed | Report as a question what is not confirmed, with what depends on the answer |
| Finding | State in a finding of a deviation where it lies, the criterion it departs from, what the work product does, what follows from it, and a correction |
| Facts | Write in a finding the fact and its figure in place of a judgement, such as the number of passes over the data in place of "slow" |
| Remarks | Give a point that departs from no criterion apart from the findings, as needing no correction |
| Severity | Give each finding its severity by its consequence, on the scale of the project, or else say whether it must be corrected before the work product is accepted |
| Record | Take the findings or the review minutes as the record of the defects of a version not yet accepted, in place of a report of its own for each, which the steps on recording a defect or a problem require |
| Address | You should write a finding about the work product, never about its author |
| Unread parts | Report what was not reviewed |
| No finding | Report a review with no finding as such |
| Work product unchanged | Change nothing in the work product under review, unless the request asks for the corrections too |
| Again | Where the work product is reviewed again after a change, review the new version as a whole, unless whoever asks for the review limits it, such as to the corrections made |
| Earlier findings | Where the work product is reviewed again after a change, check the outcome of each earlier finding |

## Managing verification results

Outcomes served: report made.

| Step | What the agent does |
|---|---|
| Receivers | Give the findings to whoever asked for the review |
| Other participants | Let nothing reach the other participants, such as a finding, a reply or an approval, unless the request or an accepted decision provides for it |
| Shown first | Before anything reaches the other participants in the user's name, show it to the user and wait for the confirmation |
| Same version | Publish on an item only findings on the text the item holds, not on a text from the conversation that can differ from it |
| Closing a finding | Mark a finding as settled, such as by resolving its thread, only where the project leaves that to the author of the change or the user asks for it |
| Others' drafts | Leave a review the user has begun and not sent as it is |

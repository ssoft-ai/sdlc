# Elements of a product release approval record

An element belongs in the record where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
The receiver, the content and the release date stand in the title lines; the criteria not met are rows of the table, and the conditions and other approvals are lines of the decision.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only where an agreement, a standard or the user asks for it.
In a review of the record, report an element as missing only by these rules, and hold the record against the form, the rules and the checks of `SKILL.md` as well.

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

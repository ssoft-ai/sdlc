# Elements of a validation log

An element belongs in the log where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
An occasion other than the set one, what was not checked and what happened in the period, such as a release, stand in the row of the check or under the table; a wrong output that says more than the values, a correction and what follows stand in the account.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only where an agreement, a standard or the user asks for it.
In a review of the log, report an element as missing only by these rules, and hold the log against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the model and the product or the task it serves, who keeps the log, and for each entry the day or another name it is referred to by |
| Occasion | always | why the check was made, such as its set time, an odd answer or a change made by the provider |
| Time | always | when the check was made, and the period the inputs and the outputs looked at come from |
| Version | always | the version of the model that ran in the period, with what goes with it, such as a prompt, a threshold or a rule around it; for a model of another provider the version it names, or that it names none |
| Compared with | always | what the values are held against, such as the training data, a check made when the model worked well or a requirement, by version or day; and the limits, or where they stand |
| Data checked | always | which inputs, outputs or test data were looked at, how many, how they were chosen, and which version a test set has |
| Values | always | each value watched, with its limit where one is set, and beside earlier ones where there are any |
| Performed by | always | who made the check, or the job that did, and who judged where a person had to say what was right |
| Not checked | something that is watched was not checked, or a check was not made at its time | what, why, and when it is made up for |
| Circumstances | something happened in the period that can bear on the values | what and when, such as a release, new users, a holiday or an outage |
| Deviations | always | each deviation with how far it goes and whether it is significant; or that there was none |
| Example | a wrong output says more than the values do | the input and the output, without anything not everyone who reads the log may see |
| Cause | there was a deviation that counts | what it comes from, such as drift of the inputs, a change of what is wanted, faulty data or a failure of the system, and how that was found; or that it is not known yet |
| Measures at once | something was done until the model is right again, by a person or by the system itself | what, from when to when, and by whom or by which threshold, such as a guardrail, a switch to a safe model or a rollback |
| Decision | an update of the model was weighed, or something else was to be decided on it | what was proposed, what speaks for and against each way, the values it rests on, who decided what and when; or that it is open, who is asked and by when |
| Followed by | something else goes on from the entry | the reference to it, such as a change request, a problem report or a new version of the data |
| Outcome | something was done about a deviation | whether the values are right again, by which later check |
| Overview | the log holds more entries than a reader takes in at a glance | the values over time with the versions of the model, so that a slow change shows |
| Corrections | an entry was corrected or declared void | what stood there, what is right, when and why, and who was told |

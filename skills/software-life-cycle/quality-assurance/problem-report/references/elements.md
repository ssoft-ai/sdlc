# Elements of a problem report

An element belongs in the report where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
Identification, Reporter, Dates, State, Classification, Severity, Responsible and Planned resolution stand in the fields of the tracker where it has them, and are not written again in the text.
Temporary solution and Known error stand under What goes wrong, Requirement not met beside Expected, Occurrence under Steps and Seen in, Configuration under Seen in, Location in the title and under Cause, Prevention, Corrective actions and Closure criteria under Fix, and Deferral and Closure under Outcome; a deferral stands there before the report is closed.
Related stands where the text speaks of it, and Additional information is attached.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only where an agreement, a standard or the user asks for it.
In a review of the report, report an element as missing only by these rules, and hold the report against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | an identifier no other problem report of the project carries, with the tracking information the means the report is kept in hold for it, and a title naming the problem and where it lies |
| Reporter | always | who reported the problem, and how to reach them |
| Dates | always | the date the report was opened; the date and the time the problem occurred, where known; and the date of each later transition, the resolution and the closure among them |
| State | always | the state of the report, under the name `references/states.md` gives it or under the name the means the report is kept in give the same state |
| Description | always | the problem as observed, and its nature |
| Requirement not met | the problem is a defect or a nonconformity | the requirement of the intended or the specified use that is not fulfilled, or the clause of the agreement, the standard or the rule of conformance that is not met, each referred to where it is recorded |
| Location | always | where the problem lies: the configuration item of the system, the software product or the information, or the activity; and the components of the product it affects |
| Configuration | the problem lies in a product | the release and the version of the software product, and the configuration the problem was found in, such as the system software, the hardware and the environment |
| Occurrence | the problem arose in a test or in operation | the steps that lead to the problem, an action in each, the inputs, the expected results, the actual results, the anomalies, the date and the time, the step of the procedure, the environment, the attempts to reproduce the problem with their results, and the observers |
| Severity | always | the severity of the problem on the scale the project sets, such as critical, major or minor, and its impact |
| Classification | the problem is classified by the scheme of categories and priorities or by other attributes | the category and the priority the scheme gives the problem, and each other attribute it is classified by |
| Related | the problem relates to another report, a request or a fix, or the report consolidates other problem reports | a reference to each: the similar problems reported earlier, the related defect reports, customer requests, recurring problems and fixes, the change requests passed for the problem, and each problem report the report consolidates |
| Known error | the cause is found or a way around is known, and the problem stays for now | that it is a known error, since when, and the way around where there is any, or the reference to it |
| Additional information | information on the problem stands outside the report, such as a log or a file | each item, attached or referred to; a dump of a process, which holds its data, named by where its owner keeps it and never attached |
| Analysis | the problem is analysed | the cause found, with the evidence that confirms it, such as an experiment, or marked as unconfirmed, the impact evaluated, the response options where the analysis names them, and the response decided with the resolution or the corrective action recommended, with what the organization's internal analysis adds; or a reference to the analysis report where it holds them |
| Prevention | the problem is analysed | the lessons learned for preventing problems of its kind, or why none is recorded |
| Responsible | the problem is assigned to someone | the person or the group responsible for analysing it, for correcting it and for checking the resolution, as far as each is assigned; and, where the project estimates this, how hard the analysis and the correction are |
| Corrective actions | a corrective action is determined | each corrective action, the person or the organization responsible for it, its due date and its state |
| Planned resolution | the resolution is agreed | the release or the releases the problem is to be fixed in, where a release carries the fix, and the expected date of closure |
| Closure criteria | the resolution is agreed | the criteria the evaluation of the resolution applies to the problem, and the actions that check the resolution again, such as the tests run again, with who performs them and by when |
| Solution | a solution is applied, temporary or permanent | each solution, marked temporary or permanent; the change it made, where it changes the product, and the release or the version that carries it; who is responsible for it, with the evidence that shows it approved and implemented |
| Temporary solution | a temporary solution is given to those who use the product | the releases it fits; the limits of its use; what it adds to the operation; its steps, with those to install it, to back up before it and to take it back; and how one checks that it works |
| Deferral | a decision has deferred the resolution | the decision, who took it and its reason, and the release, the date or the condition on which the resolution resumes; once resumed, the reason |
| Closure | the report is closed | the date, and how the report was closed: resolved, with a reference to the evaluation report; without its resolution, with the decision, who took it and its reason; or consolidated, with a reference to the report kept for the problem |

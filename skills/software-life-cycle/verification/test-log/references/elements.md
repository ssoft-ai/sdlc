# Elements of a test log

An element belongs in the log where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
The occasion, the cycle and the evidence stand in the row of the run, the happenings, the departures and the failures in its entry; the table of the runs is the overview, and a trial in use is a run. A correction stands beside what it corrects.
The form leaves out: Confirmation.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the log, report an element as missing only by these rules, and hold the log against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the product the log is of; and for each run a number, a date or a name others can refer to it by |
| Item tested | always | the item tested and its version, as the item itself or its build shows it, such as a commit |
| Occasion | always | why the run was made, such as a release candidate or the repetition after a correction, and which procedure or suite it followed, by version where it has one of its own |
| Cycle | a run repeats or completes an earlier one, or the tests are run in cycles | which cycle it belongs to, and which run it repeats, for which cases |
| Environment | always | where it ran, with what in it can change a result, such as its version, its settings and its data |
| Time | always | when the run began and ended, in a time zone the reader can tell; and the time of a case where its result can depend on it |
| Persons | always | who ran it, or the tool that did, and who answers for its results where that is another person |
| Results | always | for each case whether it passed, failed or was not run; for one that failed, what was expected and what was seen; for one not run, why |
| Happenings | something happens during the run that can bear on a result | what and when, such as a restart, a slow connection or other work in the same environment |
| Departures | the run went otherwise than its procedure says | what was done otherwise, and why |
| Failures | a case failed, or something else was noticed | the reference to the problem report, or why none was made |
| Evidence | a result cannot be seen from the entry itself | the output, the picture or the data that shows it, or where it is kept |
| Use | the log holds results of a trial in use or of applying the product | who used it, for what and how long, and what was found |
| Confirmation | the project, an agreement or a rule asks that the results be checked or approved | who checked or approved them, when, and what was found |
| Overview | the log holds more runs than a reader takes in at a glance | for each run its date, the version tested, the occasion and the result, so that the versions tested can be told from it |
| Corrections | an entry was corrected | what stood there before, what is right, who corrected it, when and why |

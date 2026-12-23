# Elements of a configuration status report

An element belongs in the report where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
A baseline or a release stands in the title or as a column, with its tag, its day and who approved it; what does not fit together, a difficulty and what was not established stand in the opening.
The form leaves out: Measures, Corrections.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the report, report an element as missing only by these rules, and hold the report against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what the report covers, such as the product, a release, an environment or an item; the date and the time it holds for; the sources it was drawn from; and, for a report that is kept, who issued it, who else contributed to it, and to whom it went |
| Summary | the report is too long to be taken in at a glance | the state of the configuration in brief |
| Items | always | each configuration item the report covers, with its version, its status, and where that version is kept |
| Relations | the state of the whole rests on how the items fit together, such as in the current integration | which items and versions stand together, and each that does not fit |
| Baselines | the report covers a baseline | each baseline, with the items and versions it holds, when it was established and by which decision |
| Releases | the report covers released items | each release by its identifier, with its date and the baseline it is built from |
| In use | the report covers a place of use, such as an environment | each such place, with the version in use there |
| Changes | the state or the history of changes is asked for, or a change under way alters what the report covers | each change with its state, such as proposed, approved or released, its date and the items it alters; and the number of the changes |
| Comparison | versions of the product are compared, such as releases, tags or environments | each item added, removed or changed, with its version on each side |
| Measures | the report serves to steer configuration management | the measures asked for, such as the number of items controlled, the number of releases, the number of changes of an item or the time a change takes |
| Difficulties | something found while reporting puts the configuration in doubt or at risk, such as an item lost, a version that cannot be traced or a record that disagrees with the item | each, with its cause where known, its effect, and what is proposed |
| Not established | a part of what is asked could not be established | that part, with the reason, and what is known instead, with its date |
| Corrections | the report is corrected | each correction, with its reason and date |

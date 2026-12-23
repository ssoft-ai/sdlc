# Elements of a database design

An element belongs in the description where its condition holds, in the part of the form whose question it answers, and may stand there as a reference to where the project holds it.
The work on the data and its size stand under Access and load, protection in the rights there, retention, backup and errors under Keeping and failures, creation and the way to the next version under Changing it, limits and requirements beside the rule, the query or the decision they concern.
The form leaves out: History.
Such an element is required only where an agreement, a standard or the user asks for it.
The last column lists what an element can hold; what the form of `SKILL.md` does not ask for is required only under the same condition.
In a review of the description, report an element as missing only by these rules, and hold the description against the form, the rules and the checks of `SKILL.md` as well.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the database, the product it belongs to, the version of the description and the version of the schema it describes |
| Database system | always | the database management system with its version, its kind, such as relational, document or key-value, the languages it is reached in and the extensions the design needs |
| What is kept | always | each thing the database keeps data on, what it means to the users of the product, and how the things are related |
| Structure | always | each table, collection or other record, with its fields, their types and meanings, its keys and its relations, or the reference to the schema that shows them |
| Rules the database keeps | the database itself rejects or changes data | each such rule, such as a constraint, a trigger or a cascade, and what the software gets when it is broken |
| Rules kept elsewhere | a rule on the data is kept by the software or by people | each, with who keeps it and what follows when it is broken |
| Physical design | the way of storing matters to speed, size or safety | what is chosen for it, such as indexes or partitions, each with its purpose |
| Access | always | each program, job and group of people that reads or changes the data, what each may do, and through which screens, reports, commands or interfaces, with the reference to its design |
| Who decides on a change | several programs or teams rely on the database | who decides on a change of it, and who has to know of it |
| Work on the data | the speed of a query matters, or data is changed by several at the same time | the main queries and changes with the time they may take, and what keeps parallel changes from harming each other |
| Size | the data grows | how much there is, how fast it grows, and up to what the design holds |
| Protection | the data has to be protected | which data, against whom, and how, such as by separate accounts or encryption |
| Retention | data is not kept for ever | what is deleted or archived, when and by what |
| Backup and recovery | the data cannot be made anew | what the design needs of the backup, how much may be lost, how the database comes back, its restart included, and the reference to the procedure |
| Errors | always | the failures of the database the software has to expect, such as a rejected change, a full disk or a lost connection, and what then happens |
| Creation | always | how an empty database is created, with the data it needs at the start |
| Way to the next version | the database holds data that must outlive a change of the schema | how each version of the schema still in use is brought to the new one, which programs keep working meanwhile, and what is done when it fails |
| Limits and peculiarities | the design limits those who use the database, or behaves otherwise than they expect | each such point, with what follows from it |
| Decisions | always | the main choices of the design, those on how the database behaves for its users included, each with its reason |
| Requirements | always | the requirements the database meets, each with the part of the design that meets it |
| History | an earlier version of the schema is in use, or explains the present one | the versions with what changed in each, and what use and upkeep showed that bears on the design |

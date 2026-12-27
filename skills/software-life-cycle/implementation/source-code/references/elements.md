# Elements of the source code

Hold in the code each element below whose condition holds, complete as its last column states.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | the software element whose code it is, each software unit identifiable as the unit of the design it realizes, such as by the name the design gives it, and the version, as the means the project keeps the code in identify it, such as a revision of its version control |
| Software units | always | each software unit and database of the element, in the programming language the project has selected, reflecting the design of the unit as the step Units of `implementation` requires |
| Algorithms | always | the algorithm of each unit, as the design describes it, or as chosen where the design leaves it open |
| Functional interfaces | always | each interface a unit provides or uses, as the design specifies it, such as its name, its parameters, its results and the errors it signals |
| Data structures | a unit defines data it holds or passes | each data structure with its data definitions, such as its fields, their types and their limits |
| Database definitions | the element keeps data in a database | the layout of the database and the relationships among its entities, defined in a form the database takes, such as the definitions of its schema and the changes that bring a database to that schema |
| Files and locking | the element keeps or exchanges data in files, or its processes access shared data concurrently | the structure of each file, and the locking that keeps the data accessed concurrently consistent |
| Organization | always | the code packaged into modules, classes, physical files or the other parts its language has, and laid out within each file, such as by its white space, grouping, blank lines, alignment, indentation and parentheses, as the coding standard sets |
| Comments | the coding standard requires them, or a reader needs a clarification the code itself does not carry | each clarification for human readers, embedded in the code without affecting its translation, and true to the code it accompanies |

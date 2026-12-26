---
name: source-code
description: Forms and keeps the source code of a software element - the instructions and data definitions of its units in a programming language -, what it holds, its states from draft through check, code review and baseline to retirement, how it is checked, and a typical form of it. Use when the code of a unit, a module or a database schema is written or changed and what it must hold, its organization, layout or comments, its handling of errors, resources, threads or untrusted input, or its conformance to the coding standard is in question; when code is checked, reviewed, merged into the branch the project releases from, held by a code freeze, superseded or retired; when its state is in question. Not for the unit tests, the build list or the package, nor for designing the units.
metadata:
  sdlc-refines: implementation
  sdlc-level: work-product
---

# Source code

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `implementation` for its work product, the source code - "the code" below: the computer instructions and data definitions of a software element, expressed in a programming language in a form that a translator, such as a compiler, an assembler or an interpreter, takes as input.
The source programs of the element are made of it, and the software units and databases the step Units of `implementation` develops are recorded in it.
It takes the form the project keeps its code in, such as files under version control.
The terms and the tasks of `implementation` apply to it; the rules below add what concerns the code itself.

## Before the work

1. Where the rules of `implementation` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| other code of the program, or a process using the same data, can run at the same time as this code or between its steps, or the code waits for an event outside the process, such as in a thread, an asynchronous function or an event handler | `references/concurrency.md` | Work |
| the code takes data from outside the process, puts data into a text that is interpreted, such as a command, a query or markup, or protects something from those not entitled to it, such as by a secret, cryptography or a restriction of access | `references/security.md` | Work |

## Purpose

The code carries the design of the element into a form from which its executable software is built and rebuilt, so that the element realizes its requirements and its design and can be tested, integrated, delivered and maintained.
It serves the outcomes constraints identified, element implemented, element packaged or stored and traceability established.
It is read by the translators that build the element from it, by those who test, review, integrate and maintain it, and by the receivers `implementation` names for it.

## Content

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

## States

The states below belong to a version of the code: the code of the element as a change leaves it, as its versions coexist, such as on branches.

```mermaid
stateDiagram-v2
    [*] --> Draft: Write
    [*] --> Draft: Revise
    Draft --> Checked: Check
    Checked --> Reviewed: Review
    Checked --> Draft: Rework
    Reviewed --> Draft: Rework
    Reviewed --> Baselined: Baseline
    Baselined --> Superseded: Supersede
    Draft --> Retired: Retire
    Checked --> Retired: Retire
    Reviewed --> Retired: Retire
    Baselined --> Retired: Retire
    Superseded --> [*]
    Retired --> [*]
```

| State | The version of the code |
|---|---|
| Draft | is being written or changed; its new and changed code is not yet checked |
| Checked | has its unit tests run and recorded and its evaluation recorded, each failure or problem found resolved or left open on a decision |
| Reviewed | has passed its code review |
| Baselined | is entered into the line of the code the project releases from or into a baseline; the software is built from this version |
| Superseded | is replaced by a later version baselined; kept in the history of the code |
| Retired | is no longer in force nor worked on; kept as a record |

## Transitions

Move a version of the code between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Write | the agent | the decision opening the implementation of a software element the project keeps no code for, such as an explicit request naming the code | the first version in the place the project keeps its code, such as a repository of its version control, with its identification |
| Revise | the agent | a change of the code of a baselined version is decided, whatever raised it, such as a change request, a modification request, a problem report, an explicit request, or a new baseline of a work product the code is built to that the code no longer meets, such as the design or the coding standard | a new version in Draft, taken from the baselined version and holding the change, the change named; the baselined version stays in force until the new version is baselined |
| Check | the agent | each element whose condition holds stands in the version | its unit tests run and recorded in the test log, and its evaluation recorded, each failure or problem found resolved or left open on a decision |
| Review | those conducting the code review the step Unit test procedures of `implementation` develops for the units, to whom the code is presented, such as project personnel, users or customers, for comment or approval | the version is checked | the code review passed, and its review minutes kept as the step Test results of `implementation` keeps it |
| Rework | the agent | a change of a version not yet baselined is needed or decided, whatever raised it, such as a problem found - a failed build, unit test or check, a criterion of the evaluation not met, a code review not passed -, a decided change, or a new baseline of a work product the code is built to that the version no longer meets, such as the design or the coding standard | the problem or the change recorded, and the code it concerns open to change |
| Baseline | the agent, through the configuration management process | the version has passed its code review, and no decision in force bars the change, such as a code freeze - a period in which the project allows no non-critical change to the code | the version in the line of the code the project releases from or in the baseline, such as by a merge into the branch the project releases from, identified by its version, and passed to the receivers `implementation` names for it |
| Supersede | the agent, through the configuration management process | a later version is baselined in its place | the version kept in the history of the code, retrievable under its version |
| Retire | the agent, on the decision that retires the code or the version | the code or a version of it ceases to apply, such as when the element it implements is retired or replaced, or the work the version serves is stopped by a decision | each version concerned that is not superseded marked no longer in force and kept where the project keeps its records |

## Work

Do the work on the code by the tasks of `implementation`; the steps below add what forming and keeping the code need.
A module below is a part of the program the other parts use only through its interface, such as a library, a package or a service.

### The change

| Step | What the agent does |
|---|---|
| State | Where the means the project keeps the code in do not show the state of a version, record the state with it, such as in its change |
| Reading first | Before writing code, read the rules of the project on code and the documents of its domain and its structure, those in the folders of the changed files included |
| Project rules | Where the accepted design or a rule of the project on code, such as its coding standard, disagrees with a rule of this skill, follow the design or the rule of the project |
| Neighbouring code | Do not treat existing code that breaks a rule of this skill, or a check turned off in the build, as a rule of the project |
| Extent | Apply the steps below to the code the work writes or changes |
| Other code | Leave the code the work neither writes, changes nor draws in, and its behaviour, as they are |
| Drawn-in code | Take into the change each call of an interface it changes, and the existing code without whose change it would break a rule of this skill or work wrongly, such as a defect in code it relies on |
| Allocated place | Make a change where the design allocates it |
| Open place | Where the design leaves the place of a change open, make the change in the module and the layer that keep the data or the behaviour it concerns, not where the work happened to enter the code |
| New files | You should put a new file beside the files of its kind |
| Reuse | Search the project, its libraries and the standard library for what the work needs, and use what is there unless a reason you state speaks against it |
| Shared cause | Where the cause of a defect stands in shared code, correct it there rather than in each place the defect shows |
| Need | Add nothing the work does not need, such as an option, an abstraction or a dependency |
| Leftovers | Remove the code the change leaves unused or commented out, and all that was added only to find a fault, such as an output or a delay |
| Outside users | Take what is used outside the project as what others rely on, such as the interface of a distributed library, a format of stored data or an exchange protocol |
| Report | Tell the user the place of the change and why it is there, each interface changed, each dependency added, each defect seen, corrected or left, each generalization worth making beyond the work, and each check that was not run |

### Values and state

| Step | What the agent does |
|---|---|
| Structured data | Pass structured data inside the program as a structure, not as text |
| Units | Carry a value with a unit, such as a duration or a size, in a type of the language or of the project that the translator or an analysis tool tells apart from a plain number, or, where the language can define none, name the unit in the name of the value |
| Identifiers | You should give the identifier of a domain entity a type of its own that the translator or an analysis tool tells apart from a plain value |
| Related values | You should pass values that describe a concept together, such as the ends of a range, as a structure |
| Swapped arguments | Where a call takes values of the same type whose order matters, make a swap visible to the translator or the reader, such as by types of their own or by naming the arguments in the call |
| Arguments that say nothing | Where a call does not show what an argument means, such as `true` for a mode, you should make it visible in the call, such as by a type with named values or by naming the argument |
| Early checks | You should choose a construct the translator or an analysis tool checks over a construct checked only at run time |
| Checks at run time | Check at run time what no tool checks before it, such as whether a value has the type it is cast to |
| Reported errors | Do not turn off a check of the translator or an analysis tool to hide an error it reports |
| Warnings | Leave no new warning of the translators and the analysis tools the project uses |
| Conversions | Make sure that a value fits the type a conversion or a calculation gives it |
| Intended loss | Write explicitly a conversion whose loss is intended |
| Results that are no number | Check a floating-point result that can be infinite or no number, such as a quotient by a value that can be zero, before its use |
| Edge cases | Handle each input that can occur as the requirements state, such as an empty or a missing one and a value at a limit |
| Outside values | Validate a value where it enters the module |
| Invalid values | Signal an invalid value as a failure rather than replace it with a default |
| Validated values | You should pass a validated value on as a type that cannot hold an invalid value, such as a port rather than a number |
| Arguments | Where the type of a parameter does not express a requirement on it, check the argument at the start of the function, not by an assertion a release build removes |
| Closed sets | Where the code distinguishes the members of a closed set, such as the states of an object or the results of a call, let no member pass unhandled or be taken for another |
| Complete sets | Where the code handles every member of a closed set, use a construct whose completeness a tool checks, with no default branch that hides a member added later |
| Last branch | Where a tool checks only through a last branch that the code handles every member of a closed set, write that branch so that the tool reports a member reaching it |
| Unchecked sets | Where the code handles every member of a closed set and there is no construct whose completeness a tool checks, have an unhandled member fail at run time |
| Construction | Create an object in a step after which it is consistent and each of its operations works, or, where a framework fills it, keep it consistent after each step |
| Derived data | Read data another object owns from its owner, or update the copy and every value computed from it whenever the owner changes the data |
| Long operations | Have an operation that runs over time work with the object it started with, not with what is current later, such as a selection |
| Immutability | You should make immutable the data the code does not change |

### Failures and resources

| Step | What the agent does |
|---|---|
| Failures | Signal each failure to the caller in the form the module uses, and so that the caller cannot overlook it, such as by an exception or by a result a tool reports as ignored |
| New modules | In a new module, choose the form of failure before writing the code |
| Failures of a new module | In a new module, signal every failure in the form chosen for it |
| Absent results | Express an absent result by a type that cannot be read without a check, or, where the language has none, by the form whose missing check a tool finds, never by a special value |
| Failure details | Where the form of a failure carries details, name in it the operation and the value it failed on, except what its readers must not see, such as a secret or personal data |
| Caught failures | Catch only the kinds of failure the code handles or converts to the form of the module |
| Kept cause | Keep the cause of a failure converted to another |
| Last place | Where a failure can pass no further, such as in an event handler, at the entry of a thread or in a task nobody awaits, catch every kind except what is no failure, such as a cancellation or a request to end the process |
| Record of a failure | Record a failure caught in its last place with its context |
| Boundaries | Where a failure cannot cross a boundary, such as that to code in another language, return it in the form of the boundary |
| Failed process | Where the entry of a process catches every failure, end the process with the exit status of a failure |
| After a failure | Leave the data and the objects consistent after a failure |
| Growth | Give a limit to what grows while the program runs, such as a cache, a queue or a log |
| Resources | Release each resource by a construct that runs on every path that leaves its use, or, where the language has none, by a release section every path leads through |

### Modules and interfaces

| Step | What the agent does |
|---|---|
| Visibility | Keep a name internal to its module or type unless code outside uses it or the work requires it |
| Internals | Use no internal part and no internal type of another module |
| Contract types | Keep a type of the contract of a module, such as its error, in that module |
| Cycles | Keep the dependencies among modules free of cycles |
| Breaking a cycle | Where modules would depend on each other, break that mutual dependency, such as by moving the shared part below them, moving the part that uses each of them above them, or calling through a callback or an interface |
| Purpose | You should put in a file or a module what serves the same purpose and changes together |
| Reuse of a type | You should reuse the implementation of another type through a member rather than by inheritance |
| Domains | Where the design divides the program into domains, use no type of a domain inside another |
| Translation between domains | Where the design divides the program into domains, translate between them by an adapter |
| Shared concepts | You should keep a type several domains use in the same meaning, such as a unit, in a module they share |
| Platforms | You should keep a construct bound to a platform behind a function or a type named for what it does |
| Dependencies | Pass to a function the data and the services it needs as parameters or as the state of its object |
| Global state | Add no global or static object that can change, except an object the code only writes to, such as a logger, and what the language or the framework gives no other means for, such as data an interrupt handler shares |
| Existing global state | Where the code needs an existing global object that can change, read it in a caller that already reads it, or else in the outermost caller the change touches, and pass it down from there |
| Results | You should return a result as a value, or as a structure with named fields, rather than write it to a parameter |
| Changed parameters | You may change a parameter the function also reads, such as a stream, as that is no result |
| Decisions | Keep the code that computes a decision apart from what reaches outside the program or varies between runs, such as input and output, the clock, random values or the environment |
| Facts | Keep a fact or a piece of logic in a place that all code needing it uses |

### Clarity

| Step | What the agent does |
|---|---|
| Names | You should name a concept, a literal that stands for it included, by the term the domain and the existing code use for it |
| Function names | Name a function after everything it does, so that no effect of a call is hidden |
| Same name | Where the language lets functions share a name, give the same name only to functions that do the same |
| Main path | You should leave a function as soon as an exceptional case is known, keeping its main path free of nesting |
| Scope | You should declare a name where it is first needed, in the smallest scope that serves it |
| First value | You should give a name its value where it is declared |
| Repeated work | You should leave out work the result does not need, such as repeating a search in a loop, searching by iteration where a lookup by key fits, or querying each element apart where a query gets them all |
| Speed | You should make code harder to read for the sake of speed only where a measurement shows the gain |

## Checks

Check the code by the criteria below as part of the step Evaluation of `implementation`.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the code, complete as Content states |
| Build | Check that the translators the project uses take the code without error, and that the executable and testable software of the element is built from it, its parts translated and linked in the order its build sets |
| Standards | Check that the code conforms to the coding standard, and its data definitions to the data definition standard, that the project sets for its language and its application |
| Work | Check that the code the change writes or changes follows the steps of Work, those of the files whose situation holds included |
| Outside effect | Check in the finished change that nothing used outside the project is changed beyond what the request or a decision names |
| Other methods | You may check the code by other methods as well, such as static analysis or an inspection |

## Relations

| Work product | Relation to the code |
|---|---|
| the software design description | holds the design of each unit, which the code reflects |
| the database design | is realized by the database definitions of the code |
| the coding standard | sets the conventions the code conforms to, such as its organization, its layout, its naming and its comments, by its language and its application |
| the verification plan; the test case specification; the software test procedure; the test data | hold the unit tests and the code review that check the code |
| the test log | records the results of the unit tests that complete the transition Check |
| the test incident report | records an incident a unit test meets in the code |
| the review minutes | record the code review whose passing completes the transition Review |
| the traceability record | records the traces between the units of the code, the requirements and the design |
| the problem report | records a problem found in the code |
| the defect report | records a defect integration or verification finds in the code |
| the change request | carries a decided change of the code, or a change the code needs in an accepted output of another process to that process |
| the modification request | asks for the modification of software in use whose approved option changes the code |
| the AI model description | tells how the model came to be that a training script, rules or a prompt in the code make |
| the build list | names the versions of the code and of the other items each build of the software item takes |
| the software item | is built from the code, with the object code, the control code and the control data the build derives or adds |
| the configuration item | holds each baselined version of the code |

## Example

Where you form the code of a unit or change its organization and the project sets no form of its own, read `references/example.md` and follow its form.

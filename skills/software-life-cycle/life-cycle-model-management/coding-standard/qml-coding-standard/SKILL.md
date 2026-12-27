---
name: qml-coding-standard
description: Forms and keeps the coding standard of a project in QML - order of the members of an object, groups of imports, module aliases, ids, form of handlers and callbacks, depth of nesting -, with the settings of qmlformat and qmllint that enforce it, and a typical standard to adopt. Use when the QML code style of a project, a .qmlformat.ini or a .qmllint.ini file is written, adopted, changed or found missing. Not for the rules that keep QML code correct in any project.
metadata:
  sdlc-refines: coding-standard
  sdlc-level: language-or-tool
---

# QML coding standard

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Purpose

This skill refines `coding-standard` for code in QML: it holds the choices the language leaves to a project and the tools that enforce them.

## Before the work

1. Where the rules of `coding-standard` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Content

| Element | Carried by |
|---|---|
| Language | the version of Qt the project builds with |
| Tools | `.qmlformat.ini` for the format and `.qmllint.ini` for the warnings, in the folder above the files they cover |
| Names | the form of the name of each kind of entity, such as an id, a property, a signal, a function and a file |
| Files | the order and the groups of the imports, and the aliases of modules |
| Order of members | the order of the parts of an object, such as its id, properties, signals, functions, assignments, handlers and children |
| Choice of forms | the form chosen where QML gives equal forms for the same thing, such as for a handler, a callback or grouped properties, and the depth from which a part is looked at for a component of its own |
| Departures | `// qmllint disable <category>` at the end of a line, with the reason in a comment above it, as `qmllint` takes each further word for a category |

## Work

| Step | What the agent does |
|---|---|
| Order by the tool | Choose between `NormalizeOrder`, by which `qmlformat` sorts the members, and `GroupAttributesTogether`, by which it sets the order of the groups and leaves that inside a group to the project |
| Another order | Where the project wants another order of the groups, turn off `NormalizeOrder` and `GroupAttributesTogether` |
| Sorted imports | Check, before `SortImports` is set, that no type name stands in more than a module the file imports, as the order of the imports can decide which is taken |
| Semicolons | Set `SemicolonRule` by what the code of the project does, as `qmlformat` adds semicolons by default |

## Checks

| Criterion | What the agent does |
|---|---|
| Format | Run `qmlformat` on the files the standard binds and compare its output with them, line ends aside; passed where they agree |
| Settings | Compare the options of `.qmlformat.ini` with those `--output-options` lists; passed where each stands there, as `qmlformat` passes over an option it does not know without a word |

## Example

Where you form the standard and the project has none to follow, read `references/example.md` and follow its form.

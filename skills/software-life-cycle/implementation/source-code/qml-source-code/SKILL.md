---
name: qml-source-code
description: Writes and changes QML source code of Qt 6 - components, properties, bindings, signal handlers, delegates and the JavaScript in them -, and the C++ side that gives types and objects to QML, and checks it with qmllint and qmlformat. Use when a .qml file, a Qt Quick component, a delegate or a view is created, changed or reviewed; when a binding loop, an unqualified access, a required property or a delegate without its model data is in question; when a C++ type, a singleton or a QObject is given to QML. Not for Qt Widgets, nor for QML tests.
metadata:
  sdlc-refines: source-code
  sdlc-level: language-or-tool
---

# QML source code

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

## Purpose

This skill refines `source-code` for code in QML of Qt 6: it holds what the language changes in the content, the work and the checks of the code.

## Before the work

1. Where the rules of `source-code` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

| Situation | File | Enters at |
|---|---|---|
| the work gives a C++ type or object to QML, or changes what a C++ type gives to it | `references/cpp-types.md` | Work |

## Content

| Element | Carried by |
|---|---|
| Software units | a component: a `.qml` file named after it, or an inline component where only its file uses it |
| Functional interfaces | the properties, the signals and the functions of the root object |
| Data structures | a type registered from C++, or the model the views show |
| Organization | a QML module, imported by its name |

## Work

| Step | What the agent does |
|---|---|
| Qt version | Use the language and the tools of the Qt version the project builds with |
| Imports | Import a module without a version number |
| Unused imports | Import a module only where the file uses it |
| Property types | Give a property the exact type of its value, `var` only where QML has none |
| Needed values | Declare `required` a property the component cannot work without, rather than give it a default |
| Computed values | Declare `readonly` a computed property its users must not set |
| Same names | In a bound component, give no outside object an id with the name of a property used inside, as the id is taken in place of the property |
| Internal members | Keep the members users must not touch in a child `QtObject`, as every property of the root object is public |
| Qualified access | Name the object, such as by its id, where the code uses a property or a function of another object |
| Ids of other files | Receive an object of another file through a property, not by its id |
| Bound components | From Qt 6.4, start a new file with `pragma ComponentBehavior: Bound` |
| Existing files | Add that pragma to an existing file only together with the change that has each of its delegates receive the model data by `required` properties |
| Commit of the pragma | Commit the pragma added to an existing file and the change of its delegates together, in a commit of their own before that of a change of behaviour |
| Data under the pragma | Use nothing the view gives the delegate that the delegate does not declare, such as `modelData`, `index` or a role, as it stops working under the pragma, and without it as soon as the delegate has a `required` property, and `qmllint` gives the same warning with and without it |
| Delegate data | Declare in a delegate a `required` property for each role it uses, or for each property of the objects of a JavaScript array, or `required property <type> modelData` where the model has no roles |
| Index of a delegate | Where a delegate uses its index, declare `required property int index` in it |
| Whole model object | Declare `required property var model` only where the name of a role is taken by a property of the delegate, or to change the model before Qt 6.10, as it hides which roles the delegate needs |
| Delegate state | Keep in a delegate no state that must last, as the view destroys and reuses delegates |
| Changes of the model | Change the data through the model, never through a copy in the delegate |
| Changes from Qt 6.10 | Where a delegate changes the data of the model from Qt 6.10 on, set `delegateModelAccess: DelegateModel.ReadWrite` on the view and assign the `required` property |
| Changes before Qt 6.10 | Where a delegate changes the data of the model before Qt 6.10, assign `model.<role>` |
| Bindings | Set a value that depends on others by a binding, as an assignment in a handler removes the binding |
| Change inside an array | After a change inside a JavaScript array or object a `var` property holds, assign the property a new one, as no binding sees such a change |
| Control moved by the user | See that a control the user moves, such as a `Slider`, shows the value of its source again where the source does not take the new one, such as by setting the binding again by `Qt.binding` in the handler of the move |
| Switched bindings | Where a binding holds only under a condition, use a `Binding` object with `when` |
| Pure bindings | Let a binding change nothing |
| Binding loops | Let a binding depend on nothing it affects |
| Change of the sender | Let a handler of a change not assign the property whose change it handles |
| Signals of C++ | Call a function of a C++ object or assign its property from QML rather than emit its signal |
| Computed in steps | Compute a value that changes in steps in a local variable and assign the property at the end, as its bindings follow each assignment |
| Handler parameters | Declare in a handler the parameters of the signal it uses |
| Foreign signals | Handle the signals of another object in a `Connections` object, by `function on<Signal>()`, rather than by a call of `connect()` whose connection outlives the receiver |
| Direction | You should have a child tell its parent of a change by a signal |
| Change of a child | You should have a parent ask a child for a change by its property or function |
| Start | Use `Component.onCompleted` only for an action that needs the complete object, never for a value a binding can give |
| Size | Give a reusable component an implicit size, by a value of your own where its content has none, such as the height of a `ListView` |
| Placement | Leave to the user of a reusable component all that sizes or places it, such as its width, its anchors or its `Layout` properties |
| States | You should hold the `states` of a reusable component in a child or in a `StateGroup`, not on its root object, as the states a user sets are added to those of the root object and share its property `state` |
| New components | You should move a part of the tree into a component of its own where it is repeated or has a state and handlers of its own, not to lessen the nesting |
| Areas | You should use an `Item` for an area without a fill and a border, not a transparent `Rectangle` |
| Variables | Never declare a variable by `var` |
| Constants | You should declare a variable by `const`, and by `let` where it is assigned again |
| Comparison | Compare values of the same type by `===` and `!==` |
| Comparison of a `url` | Convert a `url` to a string before comparing it with a string, as `===` never finds them equal |
| Comparison of a `color` | Compare a `color` by `Qt.colorEqual`, as `===` never finds it equal to a string |
| Comparison of objects | Compare by their content the values that `===` compares by identity, such as a `date` by `getTime()` |
| Shown text | Pass each text a user sees through `qsTr()` as a literal of a whole phrase |
| Values in a text | Set the values in a shown text by `arg()`, except a number that decides the plural |
| Plurals | Pass a number that decides the plural by `%n` and the last argument of `qsTr()` |
| Text by condition | Where the text depends on a condition, call `qsTr()` in each branch, as the tool that collects the texts finds only literals |

## Checks

| Criterion | What the agent does |
|---|---|
| Lint | Run `qmllint` with the import paths of the build on each changed file; passed with no new warning |
| Format | Where the project formats QML by `qmlformat`, run it with the settings of the project; passed where it changes nothing in the lines of the change |
| Missing tool | Where a tool of these checks is missing, check its rules by reading |
| Run | Load the changed component in the application or its test; passed where the QML engine prints no warning, such as of a binding loop or an undefined value |

## Example

Where you create a component and the project has none to follow, read `references/example.md` and follow its form.

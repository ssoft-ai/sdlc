# Typical QML coding standard

The example below is the standard of a small desktop application, kept in its guide for contributors.
Its rules are choices: another project may choose otherwise, and none of them binds before the project adopts it.
Follow its form, and replace the names and the versions with those of the project at hand.

````markdown
# QML coding standard

Approved by Olga Smirnova, maintainer, on 2026-11-02; earlier versions in the history of this file.

## Scope

The standard covers the `.qml` files of `app/` and `controls/`.

## Language

Qt 6.12.

## Tools

| Tool | Settings | Command |
|---|---|---|
| qmlformat | `.qmlformat.ini` | `qmlformat -i <files>` |
| qmllint | `.qmllint.ini` | the build target `all_qmllint` |

Both are those of Qt 6.12.

`.qmlformat.ini`:

```ini
[General]
IndentWidth=4
MaxColumnWidth=120
SortImports=true
GroupAttributesTogether=true
ObjectsSpacing=true
FunctionsSpacing=true
SingleLineEmptyObjects=true
```

`NormalizeOrder` stays off, as it sorts the members in another order.

## Names

- A component file is `CamelCase`, a property, a function, a signal and an id `camelCase`; none starts with `_`.
- An object has an id only where another object refers to it; the id of the root object is `root`.
- The `QtObject` with the internal members has the id `d`.

## Files

- The imports stand in the order `qmlformat` gives them, with an empty line between the modules of Qt and those after them.
- A module of Qt has no alias, except where its names collide with those of another: `import QtQuick.Templates as T` beside `import QtQuick.Controls`.

## Order of members

1. the `id`;
2. `enum` declarations;
3. `required` properties, the other properties, `readonly` properties;
4. signals;
5. functions;
6. assignments: `x`, `y`, `width`, `height`, `implicitWidth`, `implicitHeight`, `anchors`, `Layout`, the others, `states` and `transitions` last;
7. handlers, `Component.onCompleted` and `Component.onDestruction` last;
8. child objects: the visual, the others such as `Timer` and `Connections`, the `QtObject` `d`;
9. inline components.

## Choice of forms

| For | The form |
|---|---|
| a handler or a binding of an expression | a line: `onClicked: root.close()` |
| a handler or a binding with statements | a block in braces, each statement on a line of its own |
| a handler with parameters | an arrow function for an expression, `onMoved: value => root.apply(value)`; a function for a block, `onMoved: function (value) { ... }` |
| a callback, the argument of `Qt.binding` | an arrow function |
| anchors | a line for each, `anchors.left: parent.left`, not `anchors { ... }` |
| a handler deeper than 2 levels below the root object | a call of a function of `root` or `d`, with no condition and no loop |
| a tree deeper than 5 levels below the root object | looked at in the review for a part that is a component of its own |

## Comments

A comment says why, where the code cannot say it.

## Storage

The code is kept in this repository, the applications built from it with their release.
The code is obtained by a clone of this repository, an application from the page of its release.

## Departures

A warning is turned off for a line, with the reason above it:

```qml
// The host of the plugin sets hostName as a context property.
text: hostName // qmllint disable unqualified
```

## Existing code

The standard binds new and changed lines.
A file that `qmlformat` changes outside the change at hand is not formatted as a whole; it is brought in line in a commit that changes nothing else.
````

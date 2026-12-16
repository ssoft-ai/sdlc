# ADR-0005: The root sends the agent to a narrower skill

Status: accepted

## Context

The catalog is a tree: the life cycle at its root, processes below it, work products and tools
further down. A parent names none of its children, so a child is reached only where the
agent looks for it. The root said nothing about looking, and an agent that loaded the root
did the work from the root alone.

## Decision

A narrower skill is stored in a folder inside the folder of the skill it refines, in the
plain Agent Skills format. A tool providing skills to the agent delivers the tree; the
catalog adapts to no particular tool.

The root tells the agent, where the work at hand may be covered by a narrower skill, to find
that skill and load it, naming no tool and no child. No parent names its children.

## Alternatives

- **A parent lists its children.** Finds a child directly, but every new child changes its
  parent, and a parent's text grows with the tree.
- **A flat list of every skill.** Agents show descriptions only up to a budget, and a
  catalog of many levels exceeds it.
- **Each skill tells the agent to list its own folder.** Works with file access alone, but
  writes a delivery mechanism into every skill, which the providing tool already handles.

## Consequences

- Adding a skill changes no other skill.
- Agents differ in the skills of the tree they list: some list every skill, others the root
  alone. An agent listing the root alone reaches a narrower skill through a providing tool, or
  by reading the folders, since the root asks it to look for one.

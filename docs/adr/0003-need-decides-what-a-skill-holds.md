# ADR-0003: The work's need decides what a skill holds

Status: accepted

## Context

The catalog is built after the software and system life cycle standards. The work on it has
carried every item of a standard's process into the skill of that process, and later added
items found only in a national edition. A skill grew with whatever its source held: the
standards repeat common tasks across processes and name cases particular to a jurisdiction,
and a faithful transfer carried them all. Whether a line belongs in a skill was argued from
where it came from rather than from what the agent doing the work needs.

## Decision

The structure of the catalog follows the life cycle standards: its levels, its processes,
and the purpose, outcomes, activities and work products of each process.

A piece of information enters a skill where the work of that skill needs it, whatever its
source: a standard, field practice or a tool's documentation. A source is no reason for a
line to stand in a skill, and a skill names no source of its rules.

The skills form layers that agree with one another: a statement stands in the skill whose
work needs it, and a narrower skill builds on it without restating it, the convention of
force of ADR-0002 and the steps before the work excepted. By these steps the agent loads the skill
a narrower one refines, as it can come to the narrower one first, and decides in writing on each
file named under a condition, as a model seldom reads such a file otherwise.

Material supporting the authoring of skills, such as source lists and mappings, may cite its
sources; it stays outside the skills.

## Alternatives

- **Every item of the source carried over.** Makes coverage easy to check, but inherits the
  repetitions of the standards and their particular cases, and grows each skill with lines
  no agent's work turns on.
- **A filter by source, such as international standards only.** Answers where a line came
  from, which is not the question; a line from an accepted standard can still be
  unnecessary, and a line from field practice can be the one an agent needs.

## Consequences

- A skill names no source, and a line is argued from the work it serves, not from where it
  came from.
- What the work needs cannot yet be told apart from what it does not; until it can, the
  reference files of a skill hold the items of its process in full, as ADR-0004 states.

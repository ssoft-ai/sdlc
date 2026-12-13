# ADR-0008: Generalize, never enumerate cases

Status: accepted

## Context

Reviews of the skills answered a missed situation by adding a rule for it. Each pass added
conditions and edge cases, the skills grew, and the next pass found further cases, since
particular cases have no end. A model reading a long list of cases also takes the list as
complete and misses whatever it leaves out.

## Decision

A skill states general provisions. Where a situation the skill does not handle comes to
light, the provision covering it is generalized or simplified so that it holds there too; no
rule is added for the particular case. A change to a skill leaves it no more complicated
than the change requires.

## Alternatives

- **A rule per situation found.** Covers what was found and nothing else, never ends, and
  each new case can contradict an earlier one.
- **Particular cases moved to reference files.** Keeps the main file short, but the cases
  still grow without end and still read as a complete list.

## Consequences

- A review finding that names a missed situation is answered by rewording a provision, or is
  rejected where the provision already covers it.
- Lists of situations already in the skills are reviewed for provisions that cover them.

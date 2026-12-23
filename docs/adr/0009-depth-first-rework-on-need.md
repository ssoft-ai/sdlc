# ADR-0009: Depth first, rework on need

Status: accepted

## Context

Every process skill has a draft, and the checked ones waited in a chain of pull requests for
a review that grew with each skill. Checking the rest of the level before any narrower skill kept
the catalog from reaching the work agents do every day, and the rules for writing a skill
changed while the chain waited.

## Decision

The checked process skills enter the main line as they stand. A change across the whole
catalog then brings every skill in line with the accepted records wherever that needs no
rework of its substance, such as the force form of ADR-0002, the items of a particular
jurisdiction removed under ADR-0004, no source named under ADR-0003, the check of work
products passed between processes under ADR-0006 with the fixes it requires, and the root
sending the agent to a narrower skill under ADR-0005. The level of processes is then
released.

The work then goes down the tree, a branch at a time: it starts by reworking the process
skill of that branch under the accepted records, then builds the skills of work products and tools
beneath it. Any other rework of a process skill, generalizing its lists of situations under ADR-0008
included, is done when the work beneath it needs it. A rule found to lead an agent to wrong
work is corrected at once, and the rest of its skill is left as it is. A register of the skills,
kept beside the repository as working material, marks each skill reworked under the accepted
records.

## Alternatives

- **Rework every waiting skill before it enters.** Delays the whole catalog for changes most
  of it may never need, and rebases the whole chain for each.
- **Check every process skill before the first narrower skill.** Keeps the catalog away from the
  daily work of agents, where its value shows.
- **Merge and build in depth with no change across the catalog.** Leaves the main line and
  the release with mixed force forms and with items the accepted records exclude, though
  bringing them in line is mechanical.
- **Leave a rule that leads to wrong work until the rework of its skill.** Agents use the released
  skills meanwhile, and follow it.

## Consequences

- Skills of different ages stand side by side; the register beside the repository tells
  which follow the accepted records.
- A pull request goes from the main line of development, or from the branch of an open pull
  request its work builds on, and does not enter the main line while that request is open.
- A skill of a work product always refines a process skill already reworked.

# ADR-0007: The skeleton's value is shown on real tasks

Status: accepted

## Context

The level of processes was to be measured skill by skill with eval cases before its release.
A process skill rarely decides an answer on its own, so such cases measure whether a
situation is recognised rather than whether the work is done well, while the catalog's value
lies in how an agent carries a whole task through the life cycle.

## Decision

The level of processes is released without per-skill measurement. The complete skeleton is
run on a fixed set of large tasks; the traces of the agents' work are kept, and a
retrospective over them finds the failures that drive the next changes. No release waits for
every skill to be measured. Eval cases are written for a skill below the level of processes
where it decides a concrete result and a run can show whether it does.

A skill below the level of processes counts as working on a model where the runs with it, taken
together over its cases, meet a share of at least 90 % of the criteria, and no smaller a share than
the runs without it and the runs with no skill at all. A skill is finished once it works on every
model it is measured on; no release waits for that.

## Alternatives

- **Eval cases per process skill.** Costly, and measures recognition of situations rather
  than the work done.
- **A pass threshold per skill as a release condition.** The share of runs a case and a
  skill must pass held a release until every skill was measured, while a process skill
  rarely decides an answer a case can check.
- **No check before the skills of work products.** Leaves the skeleton's defects to surface
  inside the skills built on it.

## Consequences

- The task set stays fixed between versions so that their traces compare.
- The task set holds a product built from nothing and changed in later sessions: only there does it
  show whether the agent leaves what those who maintain it need.
- Each task is also run without the catalog, so that a retrospective tells what the catalog
  changed from what the agent does unaided.
- A reduction of a skill under ADR-0004 cites the trace that justifies it.
- A measurement of a skill runs its own cases with the skill and without it, or before a
  change and after it, each run loading the ancestors of the skill, the skill itself in
  every run but the run without it, and no other skill. A comparison of the whole catalog
  with no catalog is no measurement of a skill; the runs with no skill at all stand beside it.

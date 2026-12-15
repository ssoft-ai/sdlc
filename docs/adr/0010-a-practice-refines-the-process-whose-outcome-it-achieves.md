# ADR-0010: A practice refines the process whose outcome it achieves

Status: superseded by ADR-0011

## Context

The practice level lies below the processes. The requirements say that a practice refines a
process, but not which process when a way of working applies to the work products of any process: a
review examines code, a design or a requirement alike, and a debugging session may start from any
failing check. Nor does the process producing a work product settle it: the code reviews of unit
testing are a work product of implementation, passed to verification. Placed by judgement, such a
practice would stand under the root, under every process that uses it, or on an axis of its own,
and each skill of the level would be argued anew.

The life cycle standards give work of the same kind, such as a review or the analysis of a problem,
to several processes, each for an outcome of its own, and the process skills carry those overlaps
over. The routes the process skills give such work may change as they are reworked under ADR-0009.

A practice whose work is to produce and keep a work product of its process speaks of that work
product throughout, under the name the requirements give it alike in every skill; a name of its own
would set the name of the skill apart from the term its text uses.

## Decision

A practice is a way of working with the work products of a process: what is done with them, when
and how, with no particular language or tool. It holds how the tasks of its process are done where
the process skill leaves that open, and restates none of them.

A practice refines the process whose outcome it achieves, and may read the work products of any
process. Where several processes do work of the same kind, the outcome the practice achieves
decides its process, not the kind of work or the route a process skill gives it; a process doing
work of that kind for an outcome of its own does it by the tasks of its own skill, which the
practice does not refine. The issue of a practice names the outcome the practice achieves, and
where the outcomes leave the choice open, the process it refines.

A practice whose work is to produce and keep a work product of its process is named after that work
product, as `docs/requirements/skill.md` names work products, in place of the name the requirements
give a practice otherwise.

## Alternatives

- **The process producing the work products the practice works with.** The work products a practice
  works with come from several processes, as a review examines code, a design or a requirement, so
  the rule would not decide.
- **The process the process skills route the work to.** The routes overlap wherever the standards
  give work of the same kind to several processes, and they may change as the process skills are
  reworked.
- **The name of ISO/IEC/IEEE 24765 for a practice producing and keeping a work product.** Sets the
  name of the skill apart from the name of the work product its text uses.
- **A practice under the root.** The refinement chain places a child of the root at the level of
  processes, so it would be a process the life cycle standards do not name; it would also lose the
  rules of the process whose work it does, or restate them.
- **Supporting processes at the level of processes**, such as review or problem resolution of their
  own. The life cycle standards spread that work over several processes, whose skills already hold
  it; such skills would break the naming of process skills and restate those skills.
- **A copy under every process that uses it.** Repeats statements across skills, where the
  requirements place a statement in the most general skill whose work it belongs to and ADR-0003
  has a narrower skill build on it without restating it, and lists the cases of its use, which
  ADR-0008 rules out.
- **The way of working in the `references/` of a process skill.** Blurs the line between a process
  and its practices, and leaves a language or a tool with no practice to refine.
- **An axis of methods beside the tree, referred to from any skill.** Breaks the refinement chain
  the requirements state, under which no skill refers to a skill outside its chain, and a
  measurement under ADR-0007, which loads a skill with its ancestors and no other skill, would run
  without the method the skill applies.

## Consequences

- The place of each practice, a peer review and debugging included, is settled in its issue by the
  outcome it achieves, against its process skill as reworked under ADR-0009.
- A process doing work of the same kind for an outcome of its own has no practice for that work:
  its way of working stays in the tasks of its own skill, and a practice achieving the outcome of
  another process does not refine it.

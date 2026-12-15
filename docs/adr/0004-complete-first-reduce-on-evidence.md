# ADR-0004: Complete first, reduce on evidence

Status: accepted

## Context

What the work of a skill needs cannot be told apart from what it does not by reading the
skill: a reviewer's judgement of need differed from pass to pass, adding a case in a pass
and removing it in the next. Models doing the work without a line often fall back on their
own knowledge and do the work wrong. The skills serve models of different vendors and sizes,
many of which cannot be run in a check, so no run can show which lines a model can do
without.

## Decision

Until the catalog's skeleton is complete, a skill describes its process in full: every item
the life cycle standards give the process stands in the skill, written without repetition,
in the most general skill whose work it belongs to, and refined below without being
restated.

An item bound to the regulation of a particular jurisdiction is a particular case and stays
out of the skills.

A line is removed only on evidence from the work: a trace of a real task showing the line
unused, misleading or in conflict with another. Reductions start once the skeleton is
complete and can be run on real tasks.

## Alternatives

- **Keep only what the work needs, judged in review.** No test tells need apart, so the
  judgement varies by reviewer and pass and the review does not converge.
- **A size limit per skill.** Cuts by length rather than by evidence, and the lines cut are
  the ones a weaker model lacks.

## Consequences

- A review checks a skill against the list of its process's items: each item present without
  repetition, at its level, which a reviewer establishes without judging need.
- Skills grow larger than a reduced form would be, and their size is never capped.
- Traces of real tasks on the complete skeleton become the input to every reduction.

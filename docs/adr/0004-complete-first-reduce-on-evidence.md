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

A skill teaches its work. It holds the workflow, from what starts the work to an accepted
result, and the rules by which the content of the result is told right from wrong. What the
standards list - the items of a process, the elements and the structure of a work product - is
reference material, and neither the goal of the work nor the plan of the skill.

Until the catalog's skeleton is complete, a skill holds that material in full: every item the life
cycle standards give the process stands in its reference files, written without repetition, in the
most general skill whose work it belongs to, and refined below without being restated. `SKILL.md`
takes from it what a step of the workflow or a rule needs. The work products a process takes and
produces are the exception: they stand in `SKILL.md`, as every work on the process needs them.

An item bound to the regulation of a particular jurisdiction is a particular case and stays
out of the skills.

An item of the reference material is removed only on evidence from the work: a trace of a real task
showing it unused, misleading or in conflict with another. Reductions start once the skeleton is
complete and can be run on real tasks.

## Alternatives

- **The items of the standards as the body of a skill.** Tells an agent what may exist, and neither
  what to do next nor when the content is right. A skill without a workflow passes a review by the
  list of items.
- **Keep only what the work needs, judged in review.** No test tells need apart, so the
  judgement varies by reviewer and pass and the review does not converge.
- **A size limit per skill.** Cuts by length rather than by evidence, and the lines cut are
  the ones a weaker model lacks.

## Consequences

- A review tries a skill on a task first and goes through the list of items last.
- A skill built with the items as its body holds until it is brought into this form.
- Skills grow larger than a reduced form would be, and their size is never capped.
- Traces of real tasks on the complete skeleton become the input to every reduction.

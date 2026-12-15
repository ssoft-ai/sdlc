# ADR-0011: A skill of the third level holds a work product

Status: accepted

## Context

ADR-0010 made the third level a level of practices: ways of working with the work products of a
process. Laid out under that rule, the level mixed ways of working and work products: coding,
commenting and test-driven development stood beside the issue and the decision record. A work
product was spread over the practices that shape it, as source code over coding, commenting,
test-driven development and review, so that a reader looking for the rules of a work product had to
know every practice touching it. A way of working applying to the work products of every process,
such as a review or debugging, had its place settled case by case, and a development method took a
skill of its own although each of its rules falls on a particular work product.

The life cycle of a work product runs through several processes: source code is formed in
implementation, reviewed in verification and changed under configuration management.
ISO/IEC/IEEE 15289 names and describes the information items and the records of the life cycle
processes. ISO/IEC/IEEE 24765 defines a work product as an artifact produced by a process, with
source code among its examples.

## Decision

The third level is the level of work products. A skill of the level holds a work product of a
process, in the parts `docs/requirements/skill.md` states: what it is for, what it holds, its states
and transitions, how the work on it is done, the criteria of its check and the work products it
relates to.

A skill of the level refines the process whose purpose its work product serves: the change request
serves configuration management, though implementation produces the change and verification reviews
it.

A work product is named as ISO/IEC/IEEE 15289 names it, or where it has none, as the process
assessment model names it, or where that has none, as ISO/IEC 5338 names it, alike in every skill; a
skill of the level carries the name of its work product.

A skill of the level is complete as ADR-0004 has every skill: it holds every element
ISO/IEC/IEEE 15289, the life cycle standards and the standards refining its process give its work
product, and loses a line only on evidence.

A statement stands by its subject, not by the process performing the work it describes. A statement
holding only for a particular work product stands in the skill of that work product. A statement
holding alike for the work products of several processes stands in the skill of the process whose
purpose it serves, such as how a review is done in verification and how a problem is analysed,
debugging included, in quality assurance. A rule a development method sets holds where the project
has chosen the method, and stands where its subject places it; the method takes no skill of its own.

A skill of the level below refines a work product: it holds what a language or a tool changes in the
work on that work product.

This record supersedes ADR-0010. Where an earlier record speaks of a practice as a level of the
catalog, it means a skill of the third level.

## Alternatives

- **Practices, as ADR-0010 has them.** Spreads a work product over the practices that shape it and
  gives a method a skill although its rules fall on particular work products.
- **The process producing the work product as its parent.** Implementation produces the change a
  change request carries, while the change request exists to have that change approved and made;
  the producer would set a work product apart from the process it serves.
- **Each statement in the skill of the process performing the work.** The life cycle of a work
  product runs through several processes, so its rules would be spread over the process skills and
  repeated among them.
- **A skill per kind of work done on every work product, such as a review or debugging.** Its
  criteria for each work product would be listed case by case, which ADR-0008 rules out.
- **Work products in the `references/` of their process skills.** Leaves a language or a tool with
  no work product to refine, and loads every work product of a process wherever the process
  applies.
- **The level named "artifact".** "Work product" is the term ISO/IEC/IEEE 24765 gives what a
  process produces, and the term the requirements already use.
- **Names from the process assessment model first.** ISO/IEC/IEEE 15289 describes the work product
  a skill of the level holds; a name from another source would part the name from that
  description.
- **Names of the level apart from the names in the process skills.** A work product would carry
  different names in a skill and in the skill it refines, and a rule would be needed for each
  place a name stands.

## Consequences

- The rules of a work product are found in its skill. A method's rules are spread over the work
  products it shapes.
- Each skill of the level is filed against `docs/requirements/skill.md` under its work product, and
  built once the process skill it refines is reworked under ADR-0009.
- A process skill, reworked under ADR-0009, takes the names of its work products from
  ISO/IEC/IEEE 15289 and gives up to the skill of another process a statement that serves the
  purpose of that process.
- The value of `sdlc-level` for the level changes from `practice` to `work-product`; no skill of the
  catalog carries the old value.

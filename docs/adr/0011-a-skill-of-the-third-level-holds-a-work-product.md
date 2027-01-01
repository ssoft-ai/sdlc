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
process, in the parts `docs/requirements/skill.md` states.

A skill of the level refines the process whose purpose its work product serves: the change request
serves configuration management, though implementation produces the change and verification reviews
it.

A work product takes the name that suits its work, chosen with ISO/IEC/IEEE 15289, the process
assessment model and ISO/IEC 5338 as references, and carries it alike in every skill; a skill of the
level carries the name of its work product.

A skill of the level teaches to make its work product well: brief, useful to its readers, and free
of what they cannot use. Its `SKILL.md` holds the workflow, the states of the work product with the
transitions between them, and the rules by which the content is told right from wrong. The rest
stands in its references, the elements the standards give the work product complete, as ADR-0004
states.

A statement stands by its subject, not by the process performing the work it describes. A statement
holding only for a particular work product stands in the skill of that work product. Which work
products a process takes and produces are statements about the process and stand in its skill. So are
the question a work product answers, what it is formed from and when it is needed: they stand in the
skill of the process whose purpose the work product serves. A process producing a work product for
the purpose of another says what it puts into it, and when. A statement holding alike for the work
products of several processes stands in the skill of the process whose purpose it serves, such as how
a review is done in verification and how a problem is analysed, debugging included, in quality
assurance. A rule a development method sets holds where the project has chosen the method, and stands
where its subject places it; the method takes no skill of its own.

A skill of the level below refines a work product: it holds what a language or a tool changes in the
work on that work product.

This record supersedes ADR-0010.

## Alternatives

- **Practices, as ADR-0010 has them.** Spreads a work product over the practices that shape it and
  gives a method a skill although its rules fall on particular work products.
- **The process producing the work product as its parent.** Implementation produces the change a
  change request carries, while the change request exists to have that change approved and made;
  the producer would set a work product apart from the process it serves.
- **Each statement in the skill of the process performing the work.** The life cycle of a work
  product runs through several processes, so its rules would be spread over the process skills and
  repeated among them.
- **What a work product is formed from and when it is needed, told by its own skill.** Told
  there from the side of each work product, it came to contradict the inputs and the outputs of the
  processes. An agent choosing what to form next would have to open the skill of every work product
  of the process.
- **A skill per kind of work done on every work product, such as a review or debugging.** Its
  criteria for each work product would be listed case by case, which ADR-0008 rules out.
- **The elements as the body of the skill.** On tasks written for the measurement, documents formed
  by such skills were longer by about a quarter than those formed without a skill and met about as
  many criteria.
- **The form of a document in `SKILL.md`.** Measured so, but of use only where a document is formed
  and the project sets no form. There the agents opened a reference file named under that condition.
- **Work products in the `references/` of their process skills.** Leaves a language or a tool with
  no work product to refine, and loads every work product of a process wherever the process
  applies.
- **The level named "artifact".** "Work product" is the term ISO/IEC/IEEE 24765 gives what a
  process produces, and the term the requirements already use.
- **Names as a standard gives them.** Binds a skill to wording made for another reader, and leaves
  a work product no standard names without a rule.
- **Names of the level apart from the names in the process skills.** A work product would carry
  different names in a skill and in the skill it refines, and a rule would be needed for each
  place a name stands.

## Consequences

- Measured on documents before the workflow was required, skills with rules and a form giving each
  fact a place of its own met more criteria than those with the elements; with a form whose parts
  overlap they did not. A steady gain over the ancestors of the skill alone is not shown.
- The rules of a work product are found in its skill. A method's rules are spread over the work
  products it shapes.
- Each skill of the level is filed against `docs/requirements/skill.md` under its work product, and
  built once the process skill it refines is reworked under ADR-0009.
- A process skill, reworked under ADR-0009, gives up to the skill of another process a statement
  that serves the purpose of that process.
- The value of `sdlc-level` for the level changes from `practice` to `work-product`; no skill of the
  catalog carries the old value.

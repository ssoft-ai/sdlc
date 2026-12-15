# Qualification testing and readiness for delivery

These rules add to `SKILL.md` where a software item or the system is qualification-tested, or the
system is concluded ready for delivery. Qualification testing is the verification of an integrated
software item or of the integrated system against its qualification requirements: the criteria by
which it is recognized as conforming to its specified requirements and ready for use or for
integration. A row naming a software item or the system applies where that item or the system is
qualification-tested.

| Term | Meaning |
|---|---|
| qualification requirement | a requirement of a software item or of the system that its qualification testing tests |
| deliverable product | the product delivered to the acquirer or released to its users |

Carry out the tasks of this file that concern a software item for each software item, or for each
configuration item where the project defines configuration items.

## Preparing for verification

Outcomes served: approach defined.

| Step | What the agent does |
|---|---|
| Qualification requirements | For the system, you should include in its qualification requirements the criteria for evaluating conformance to the system requirements |
| Earlier tests | You may develop the tests of the system during the analysis of the system requirements, and the tests and the test data of the software product during the analysis of the software requirements, the detailed design or the construction of the software |

## Performing verification

Outcomes served: element verified, readiness confirmed, evidence provided.

| Step | What the agent does |
|---|---|
| Criteria | Develop the criteria by which the integrated software item demonstrates compliance with the software requirements, and, for the system, the criteria for evaluating conformance to the system requirements |
| Tests | Describe the tests that the integrated software product, and for the system the whole system, still lacks, building on those the integration process passes: the requirements under test, the input data and the criteria, so that the set of tests of the software product demonstrates compliance with the software requirements |
| Item testing | For a software item, perform its qualification testing under its qualification requirements and against the criteria, ensuring that the implementation of each software requirement is tested for compliance, and record the results |
| System testing | For the system, perform its qualification testing under its qualification requirements and against the criteria, ensuring that the implementation of each system requirement is tested for compliance and that the system is ready for delivery, and record the results |
| User documentation | Update the user documentation as necessary |
| Item evaluation | For a software item, evaluate its design, its code, its tests, its test results and its user documentation for the test coverage of its requirements, the conformance to the expected results, the feasibility of system integration and testing, where they are performed, and the feasibility of operation and maintenance, and record the results |
| System evaluation | For the system, evaluate it for the test coverage of the system requirements, the conformance to the expected results, and the feasibility of operation and maintenance, and record the results |
| Evaluation aim | For the system, you should orient the evaluation criteria to its readiness for delivery |
| Audits | Where an audit of the software item or of the system is conducted, support it, and record its results |
| Postponed audits | Where hardware and software are developed or integrated together, you may postpone the audits of a software item until the qualification testing of the system |
| No repeated audit | You should not audit again a software configuration item already audited |
| Deliverable product | Once the audits, where conducted, have succeeded, update and prepare the deliverable product: a software item for system integration, system qualification testing, software installation or software acceptance support; the system for installation and acceptance support |

## Managing verification results

Outcomes served: readiness confirmed, report made.

| Step | What the agent does |
|---|---|
| Readiness | For the system, confirm that it is ready for delivery only where each of its qualification requirements is verified, and name each condition of delivery that only the checks of acceptance can confirm |
| Communication | For the system, communicate its test results to all the stakeholders |

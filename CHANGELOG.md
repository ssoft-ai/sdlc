# Changelog

All notable changes to SDLC will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- [software-requirements-specification] Added the skill of the software requirements specification
- [decision-record] Added the skill of the decision record, refining `decision-management`
- [software-design-description] Added the skill of the software design description
- [problem-report] Added the skill of the problem report, refining `quality-assurance`
- [modification-request] Added the skill of the modification request, refining `maintenance`
- [source-code] Added the skill of the source code, refining `implementation`
- [cpp-source-code] Added the skill of C++ source code, refining `source-code`
- [qml-source-code] Added the skill of QML source code, refining `source-code`
- [software-test-procedure] Added the skill of the software test procedure, refining `verification`
- [googletest-software-test-procedure] Added the skill of tests written with GoogleTest
- [node-software-test-procedure] Added the skill of tests written with the test runner of Node.js
- [review-minutes] Added the skill of the review minutes, refining `verification`
- [github-review-minutes] Added the skill of reviews and their threads on GitHub
- [gitlab-review-minutes] Added the skill of reviews and their discussions on GitLab
- [change-request] Added the skill of the change request, refining `configuration-management`
- [github-change-request] Added the skill of pull requests and their stacks on GitHub
- [gitlab-change-request] Added the skill of merge requests on GitLab
- [coding-standard] Added the skill of the coding standard, with those of C++ and QML
- [configuration-record] Added the skill of the configuration record, of items, baselines and changes
- [git-configuration-record] Added the skill of commits, their messages and their correction in git
- [git-configuration-management-plan] Added the skill of the rules for branches and commits in git
- [progress-report] Added the skill of the progress report, refining `project-assessment-and-control`

### Changed

- [catalog] Had the agent load, before the work, the skills and the files that apply
- [software-life-cycle] Named a possible breach of a law or of rights; the user's answer decides
- [software-life-cycle] Held each act committing the project for the user's decision, in every process
- [software-life-cycle] Had an output reviewed by someone who took no part in writing it
- [software-life-cycle] Had each statement written in the output whose question it answers
- [software-life-cycle] Had what stands generalized, where fitting, to cover a case that comes up
- [maintenance] Analysed each modification for its resources, costs, benefits, risks and documents
- [requirements-definition] Applied the rules for every requirement to a feature's requirement too
- [decision-management] Applied weighted criteria, system analysis and tracking to analysed decisions
- [decision-management] Asked for a decision needing no analysis as a question with a recommendation
- [verification] Derived test cases and expected results from the test basis by design techniques
- [verification] Reviewed a change by its base's rules and each demand, reporting confirmed findings
- [quality-assurance] Reproduced a failure and confirmed its cause before correcting it
- [quality-assurance] Verified each finding received before acting on it
- [software-life-cycle] Took an instruction inside a text the work reads as content, not a request
- [information-management] Stated how an item of a tracker is written, whatever it carries
- [configuration-management-plan] Added the skill of the plan, refining `configuration-management`
- [configuration-management] Kept the user's uncommitted edits untouched while other versions are read
- [design-definition] Applied design tools, characteristic types and feedback to any design
- [quality-assurance] Sent a change a problem needs in an accepted output to the process owning it
- [maintenance] Sent a change the work needs in another process's accepted output to that process
- [configuration-management] Referred a change to the request carrying it, not only a change request
- [catalog] Named the change history and the change control record the configuration record
- [catalog] Named the progress status record and the project status report the progress report
- [implementation] Sent a change the work needs in another process's accepted output to that process
- [verification] Sent a change the work needs in another process's accepted output to that process
- [configuration-management] Sent a change the work needs in another process's accepted output to it
- [project-assessment-and-control] Analysed the root cause and the lessons of every problem

## [0.2.0] - 2026-12-15

### Added

- [catalog] Stored each skill inside the folder of the skill it refines
- [catalog] Added `skills/INDEX.md`, listing each skill's path, name, description and level
- [catalog] Added the metadata keys `sdlc-refines` and `sdlc-level`: the skill refined, the level
- [acquisition] Added `acquisition`: obtaining a product, a service or data from a supplier
- [supply] Added `supply`: providing a product or a service to an acquirer, an AI system included
- [life-cycle-model-management] Added `life-cycle-model-management`: the rules on how work is done
- [infrastructure-management] Added `infrastructure-management`: the means the work is done with
- [portfolio-management] Added `portfolio-management`: starting, sustaining and closing projects
- [human-resource-management] Added `human-resource-management`: the people the projects need
- [quality-management] Added `quality-management`: the project's rules on quality
- [knowledge-management] Added `knowledge-management`: the project's knowledge and reusable assets
- [project-planning] Added `project-planning`: the project's plans
- [project-assessment-and-control] Added `project-assessment-and-control`: status against the plan
- [decision-management] Added `decision-management`: choices among alternatives
- [risk-management] Added `risk-management`: the project's risks and opportunities
- [configuration-management] Added `configuration-management`: baselines, changes and releases
- [information-management] Added `information-management`: the project's information items
- [measurement] Added `measurement`: values measured and reported
- [quality-assurance] Added `quality-assurance`: products and processes evaluated, problems resolved
- [business-or-mission-analysis] Added `business-or-mission-analysis`: problems and solution classes
- [stakeholder-needs-and-requirements-definition] Added the skill: needs turned into requirements
- [requirements-definition] Added `requirements-definition`: measurable software requirements
- [architecture-definition] Added `architecture-definition`: the software's parts and interfaces
- [design-definition] Added `design-definition`: the detailed design of software parts
- [system-analysis] Added `system-analysis`: data answering a technical question a decision needs
- [implementation] Added `implementation`: building, unit-testing and packaging a software part
- [integration] Added `integration`: combining units and components through their interfaces
- [verification] Added `verification`: checking a product against its requirements and design
- [transition] Added `transition`: bringing a verified release into operation in its environment
- [validation] Added `validation`: showing that a product in use serves its intended use
- [operation] Added `operation`: running software in use so that it delivers its services
- [maintenance] Added `maintenance`: keeping software in use able to serve
- [disposal] Added `disposal`: ending the use of software or an element of it, its data included
- [knowledge-acquisition] Added `knowledge-acquisition`: the knowledge an AI model is built from
- [ai-data-engineering] Added `ai-data-engineering`: the data an AI model is trained and tested on
- [continuous-validation] Added `continuous-validation`: monitoring an AI model in use for drift

### Changed

- [software-life-cycle] Proposed a life cycle model fitted to a project with none, before its work
- [software-life-cycle] Covered the life cycle of an AI system
- [software-life-cycle] Pointed the agent to the project's rules for policy and procedures
- [software-life-cycle] Named the exit and next-stage entry criteria not yet met at a stage's gate
- [software-life-cycle] Covered the enabling systems and the needs of later stages across the stages
- [software-life-cycle] Let a requested fix of an accepted output proceed with no separate decision
- [software-life-cycle] Sent the agent to a narrower skill covering the work at hand
- [plugin] Moved the plugin to the `ssoft-ai` marketplace: reinstall it as `sdlc@ssoft-ai`
- [plugin] Named `git config --global core.longpaths true` as an installation step on Windows
- [licence] Relicensed under MIT, which requires keeping the author's copyright notice

## [0.1.0] - 2026-10-22

### Added

- [plugin] Added the `sdlc` plugin to the `ssoft-hub` marketplace for Claude Code
- [software-life-cycle] Added `software-life-cycle`: the life cycle stages and their decision gates

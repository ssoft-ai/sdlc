# Changelog

All notable changes to SDLC will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- [catalog] Stored each skill inside the folder of the skill it refines
- [catalog] Added `skills/INDEX.md`, listing each skill's path, name, description and level
- [continuous-validation] Added `continuous-validation`: monitoring an AI model in use for drift
- [ai-data-engineering] Added `ai-data-engineering`: the data an AI model is trained and tested on
- [knowledge-acquisition] Added `knowledge-acquisition`: the knowledge an AI model is built from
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
- [configuration-management] Added `configuration-management`: items, baselines, changes and releases
- [information-management] Added `information-management`: the project's information items
- [measurement] Added `measurement`: values measured and reported
- [quality-assurance] Added `quality-assurance`: products and processes evaluated, problems resolved
- [business-or-mission-analysis] Added `business-or-mission-analysis`: problems and solution classes
- [stakeholder-needs-and-requirements-definition] Added the skill: needs turned into requirements
- [requirements-definition] Added `requirements-definition`: measurable software requirements
- [architecture-definition] Added `architecture-definition`: the software's parts and interfaces
- [design-definition] Added `design-definition`: the detailed design of software parts
- [system-analysis] Added the process skill
- [implementation] Added the process skill
- [integration] Added the process skill
- [verification] Added the process skill
- [transition] Added the process skill
- [validation] Added the process skill
- [operation] Added the process skill
- [maintenance] Added the process skill
- [disposal] Added the process skill
- [catalog] Added the metadata key `sdlc-level`, naming the level a skill stands at

### Changed

- [software-life-cycle] Proposed a life cycle model fitted to a project with none, before its work
- [software-life-cycle] Covered the life cycle of an AI system
- [software-life-cycle] Pointed the agent to the project's rules for policy and procedures
- [software-life-cycle] Judged a stage at its decision gate by exit criteria taken from its outputs
- [software-life-cycle] Covered the enabling systems and the needs of later stages across the stages
- [software-life-cycle] Let a requested fix of an accepted output proceed without a separate decision
- [software-life-cycle] Sent the agent to a narrower skill covering the work at hand
- [plugin] Moved installation to `claude plugin marketplace add ssoft-ai/marketplace`
- [licence] Relicensed under MIT, which requires keeping the author's copyright notice

## [0.1.0] - 2026-10-22

### Added

- [plugin] Added the `sdlc` plugin to the `ssoft-hub` marketplace for Claude Code
- [software-life-cycle] Added `software-life-cycle`: the life cycle stages and their decision gates

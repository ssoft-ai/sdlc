# SDLC

Software development life cycle skills for AI agents.

SDLC is a catalog of skills that carries an AI agent - Claude Code, Codex, Cursor and
others - through software development the way the industry standards describe it. The
catalog is ordered from the general to the specific: the software life cycle, its processes
after ISO/IEC/IEEE 12207, the practices that carry out a process, and what a language or a
tool adds to a practice.
Every skill follows the open [Agent Skills](https://agentskills.io) format; for Claude Code
the catalog ships as a plugin. Licensed under the [MIT licence](LICENSE.md).

## Requirements

- An agent that reads skills in the Agent Skills format: Claude Code with plugin support,
  Codex, Cursor or another

## Installation

### Claude Code

```sh
claude plugin marketplace add ssoft-ai/marketplace
claude plugin install sdlc@ssoft-ai
claude plugin install skill-router@ssoft-ai
```

Claude Code lists the root of the catalog, called as `/sdlc:software-life-cycle`; the skill
router finds the skills below it. The plugin is installed from `main`, which carries released
versions only.

| Action | Command |
|---|---|
| update | `claude plugin update sdlc` |
| remove | `claude plugin uninstall sdlc` |

### Other agents

The catalog is a tree of folders, each skill a folder holding its `SKILL.md`: the root stands
directly in `skills/`, every other skill inside the folder of the skill it refines.

```
skills/
  software-life-cycle/
    SKILL.md
    verification/
      SKILL.md
```

The folder of the root goes where the agent reads skills from, as the agent's own
documentation states. Some agents, Codex among them, list every skill of the tree; an agent
listing the root alone reaches the skills below through the
[skill router](https://github.com/ssoft-ai/skill-router).

### Windows

Git for Windows writes no path longer than the Windows limit by default, so an installation
into a configuration folder with a long path fails. Lift the limit before installing:

```sh
git config --global core.longpaths true
```

## Working with a project

The agent follows the life cycle model the project describes: its stages, the decisions
that open and close them, and where their outputs and records are kept. In a project that
describes none, the agent proposes the default life cycle model of the catalog before the first
work and asks; the life cycle model accepted is recorded as a decision and followed from then on.

## See also

- [CHANGELOG](CHANGELOG.md)
- [CONTRIBUTING](CONTRIBUTING.md)

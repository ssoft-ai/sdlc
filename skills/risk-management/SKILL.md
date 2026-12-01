---
name: risk-management
description: Keeps a project's risks - threats and opportunities - in a risk profile and treats them. Use when work meets a risk - a known vulnerability, a change without rollback, a dependency that may fail, a date at stake; when a request carries a risk above its acceptable level; when the risks of a release, a change or an option are analysed; when the risk strategy or profile is set, reviewed or reported.
metadata:
  sdlc-refines: software-life-cycle
  sdlc-level: process
---

# Risk management

This skill refines `software-life-cycle` for the risk management process: the project identifies,
analyses, treats and monitors its risks continuously over the life cycle of a product or a service.
The agent shall follow the organization's policy and procedures for risk management, where the
organization has set them.

A risk is the effect of uncertainty on objectives: negative, a threat, or positive, an opportunity.

| Term | For a risk met in the work |
|---|---|
| risk profile | the record of the project's risks and their state: a risk register or another information item the project keeps |
| acceptable level | the threshold above which a risk requires a response |
| risk management strategy, its context | what the project has recorded - a risk management plan, a security policy; the project's goals and constraints as the context |
| stakeholders who decide on risks | those the project names, among the parties responsible for risk management, to decide on risks; the user, where it names none |
| risk action request | naming, before the action, the risk, its likelihood and consequences, the options and the one recommended, with grounds |
| risk mitigation plan | the actions of a response, in its problem report or the profile entry |
| managing a response as a problem | a problem report, tracked to closure by the means the project handles problems with |

## Acts that bind the project

| Act | An explicit request does not decide it while | Tasks still due on an explicit request |
|---|---|---|
| selecting a response to a risk | - | Estimate; Response options, for the response named only |
| accepting a risk above its acceptable level, carrying out a request that carries one included | the risk, known to the agent, is not named to the user with its likelihood, consequences and the response options | Estimate; Comparison; Response options; Accepted risk |
| setting or changing the acceptable levels and the conditions for accepting a risk | - | Acceptable levels, Level record |

The agent shall not carry out an act of the table before the decision that opens it
(`software-life-cycle`). The agent shall treat that decision as missing where a condition of the
second column is known to hold and the request does not name it. The agent shall not omit, on an
explicit request, a record a task of this skill requires, such as the risk in the profile. The agent
shall treat a request as the selection of a response only where the user is among the stakeholders
who decide on risks. The agent shall treat a request the user confirms after the risk is named as
the acceptance of that risk only where the user is among the stakeholders who decide on risks.

## Where the other situations stand

| Situation | File | Enters at |
|---|---|---|
| the risk management strategy or context is set or changed, or the project has recorded none | `references/planning.md` | Identification |
| the risks of a project, a release, a change or an option are analysed on purpose | `references/identification.md` | Identification |
| an opportunity is pursued or met | `references/opportunities.md` | Identification; Response options |
| work touches a recorded risk, a response falls short, an output is presented for a decision, or the profile is due to the stakeholders | `references/monitoring.md` | after Effectiveness; Estimate, for a recorded risk |
| the risk management process itself is reviewed; a response is closed, or a stage or the project ends, and its lessons are due | `references/process-evaluation.md` | after Tracking |
| the system is an AI system or includes one, as `software-life-cycle` defines one | `references/ai-system.md` | Identification; Response options |
| the process is assessed or reported on | `references/process.md` | none: the file is consulted |
| the source of an input or the receiver of an output is named | `references/work-products.md` | any step |

The agent shall apply the rules and the acts of a file wherever its situation holds, in addition to
those of this file.

## A risk met in the work

Outcomes served: risks identified, risks analysed, responses selected, responses implemented, risk
state measured.

The common situation is a risk the work meets - "the library we use has a known vulnerability".

| Step | What the agent does |
|---|---|
| Identification | shall identify a risk it notices in any work, not only when asked, in the categories of the risk management context |
| Profile | shall establish and maintain the risk profile |
| Record | shall record the risk in the profile |
| Place | shall propose, where the project names no place for the profile, one with the output of the work, and name the risk to the user until the place is decided |
| Estimate | shall forecast each risk identified, estimating the likelihood of its threat and its consequences |
| Basis | should present an estimate resting on no data as an expert evaluation with its basis, on a qualitative scale for instance, never as a bare number |
| Acceptable levels | shall define and justify, where the project has recorded none, the acceptable levels and the conditions for accepting a risk, and present them with the risk for a decision |
| Level record | shall record them once they are decided |
| Comparison | shall compare each risk with its acceptable level - until a level is decided, with the one proposed |
| Priority | shall rank the risks by a risk measure of likelihood and consequences, weighed by the stakeholders' criteria, setting the priority in which they receive resources |
| Profile entry | shall record in the profile the risk management context and, per risk, the likelihood - the frequency of its threat -, the time the threat takes to develop, the consequences, the acceptable level, the weight and the priority by the stakeholders' criteria, the actions planned in response with the resources they need, the response status, and the period and the duration of the control of the integrity of its monitored parameters and the time to restore their integrity after a violation |
| Response options | shall define, justify and record, for each risk above its acceptable level, the recommended response strategies and measures, each alternative with a measurable effectiveness measure, the alternatives ranked with the recommended first |
| Options covered | should cover at least eliminating the risk, reducing its likelihood or mitigating its consequences, and accepting it, with information on the effectiveness of each |
| Risk action request | shall present the recommended alternatives, preventive measures included, to the stakeholders who decide on risks in a risk action request |
| Decision record | shall record the decision on each risk action request - who decided, the option selected, accepted, rejected or changed, and its grounds - in the profile |
| Implementation | shall implement the response the stakeholders who decide on risks selected, bringing the risk to its acceptable level and keeping it within it, by actions per risk or set of risks, ordered by priority, likelihood and consequences or another threshold the project has defined, and recorded in the risk mitigation plan |
| Accepted risk | shall handle a risk the stakeholders who decide on risks accepted above its acceptable level as high priority whatever its rank, monitor its critical parameters continuously, and forecast and analyse it quantitatively for whether further actions are needed |
| Tracking | shall manage the response selected, targeted preventive measures included, as a problem through the project assessment and control process; its problem reports form the corrective action register |
| Effectiveness | shall analyse and monitor, for each response implemented, the effectiveness measure set at Response options, comparing the risk with its earlier forecast, and record the effect the response achieves |

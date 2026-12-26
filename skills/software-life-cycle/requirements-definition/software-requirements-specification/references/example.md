# A typical software requirements specification

The example below is the specification of a small web service that is itself the system.
Follow its form: a heading per element of Content, an element whose condition does not hold kept with the reason, each requirement in a table row with its identifier, priority, criticality, rationale and trace.
Replace the content with that of the software at hand.

````markdown
# Software requirements specification: Room booking service

| Field | Value |
|---|---|
| Software | Room booking service, the software product; it is the system |
| Version | 1.3 |
| State | Baselined |

## Traceability methods

Each requirement names in "Traces to" the stakeholder requirement it serves.
The tracker links each requirement to the architecture elements, the software items and units that realize it and the tests that verify it; a requirement with no such link is reported by the weekly trace query.

## Assumptions and dependencies

| Id | Assumption or dependency |
|---|---|
| AD-1 | The company directory provides the users and their departments over LDAP |
| AD-2 | The office manager keeps the rooms and their capacity in the service itself |

## Standards and procedures

- The coding standard and the test procedure of the project's contributor guide.
- The organization's accessibility guideline for web interfaces.

## Requirements

Priority: must, should, could.
Criticality: high, where a failure stops the booking of rooms; low otherwise.

### Functions

| Id | Requirement | Priority | Criticality | Rationale | Traces to |
|---|---|---|---|---|---|
| F-1 | An employee books a free room for a time slot of 15 to 480 minutes | must | high | the core need of the employees | StR-2 |
| F-2 | The service rejects a booking that overlaps another booking of the room | must | high | double bookings disrupt meetings | StR-2 |
| F-3 | The service answers 95% of the requests within 1 s, and never later than 5 s, with up to 300 users at once | should | low | the users book between meetings | StR-6 |
| F-4 | The service is used from current desktop and mobile browsers on the company network and its VPN | must | high | employees book from the office and from home | StR-1 |

### Business, organizational and user requirements

| Id | Requirement | Priority | Criticality | Rationale | Traces to |
|---|---|---|---|---|---|
| B-1 | The service charges each booking to the department of the employee and reports the cost of each department to the office manager | should | low | the facility costs are split by department | StR-8 |

### Critical performance measures

- StR-6, the service answers whenever a room is needed: F-3, 95% of the requests within 1 s; Q-1, available 99.5% of working hours; P-2, at most 5 minutes of downtime for an update.
- StR-3, a room is booked in passing: E-1, at most 3 steps.

### Interfaces

| Id | Requirement | Priority | Criticality | Rationale | Traces to |
|---|---|---|---|---|---|
| I-1 | The service reads users and departments from the directory over LDAPS | must | high | no other user list to keep | StR-1 |
| I-2 | The service offers its bookings to calendar clients as an iCalendar feed | could | low | employees plan in their calendars | StR-5 |

### What the sides share

| Interface | Relation | Shared, and its form | Time and order |
|---|---|---|---|
| I-1 | the directory leads, the service only reads | the name and the department of an employee, as an entry of the directory | read at each sign-in |
| I-2 | the service leads, the calendar client only reads | the room and the time of each booking, with no names, as an iCalendar feed | none critical |

### Software elements

Not applicable: the requirements call for no software element of their own.

### Quality

Characteristics after the product quality model the project uses.

| Id | Requirement | Priority | Criticality | Rationale | Traces to |
|---|---|---|---|---|---|
| Q-1 | Reliability (availability): the service is available 99.5% of working hours in a month | must | high | rooms are booked all day | StR-6 |
| Q-2 | Maintainability: a change of a booking rule is configured and in force within a working day, with no new release | should | low | the rules change each year | StR-9 |

### Criticality

Not applicable: the service bears on no safety, health or mission-critical function.

### Safety

Not applicable: the service can cause no harm to people, property or the environment.

### Security

| Id | Requirement | Priority | Criticality | Rationale | Traces to |
|---|---|---|---|---|---|
| S-1 | Only an authenticated employee sees who booked a room | must | high | the names of employees are personal data | StR-7 |

### Ergonomics

| Id | Requirement | Priority | Criticality | Rationale | Traces to |
|---|---|---|---|---|---|
| E-1 | An employee books a room in at most 3 steps from the start page | should | low | booking happens in passing | StR-3 |
| E-2 | The web interface meets the organization's accessibility guideline | must | low | employees with disabilities book rooms too | StR-4 |

### Data

| Id | Requirement | Priority | Criticality | Rationale | Traces to |
|---|---|---|---|---|---|
| D-1 | A booking holds the room, the slot, the employee and the department; bookings are kept 2 years | must | high | the cost split and the audit need the history | StR-8 |

### Error handling and recovery

| Id | Requirement | Priority | Criticality | Rationale | Traces to |
|---|---|---|---|---|---|
| H-1 | Where the directory is unreachable, the service keeps the sessions already open and refuses new logins with a message | must | high | a directory outage stops no booking in progress | StR-6 |
| H-2 | After a failure the service restores all bookings confirmed before it | must | high | a lost booking is a lost meeting | StR-2 |

### Design constraints

| Id | Constraint | Priority | Criticality | Rationale | Traces to | Source |
|---|---|---|---|---|---|---|
| C-1 | The service runs on the company's container platform | must | high | no other platform is operated | StR-11 | the operation constraints of the IT department |

### Statutory and regulatory requirements

| Id | Requirement | Priority | Criticality | Rationale | Traces to | Source |
|---|---|---|---|---|---|---|
| L-1 | The personal data of employees are deleted 2 years after their last booking | must | high | the law binds the company | StR-7 | the data protection law that applies to the company |

### Requirements from reviews

| Id | Requirement or issue | Review |
|---|---|---|
| V-1 | F-3 now states its limit for 300 users at once | the technical review of version 1.2 |

### Qualification

| Requirements | Method | Conditions |
|---|---|---|
| F-1, F-2, B-1, I-1, I-2, S-1, D-1, H-1, H-2, O-1, P-2 | test | the test environment with a test directory |
| F-3, Q-1 | test under load; analysis of a month of operation | 300 simulated users |
| F-4 | test | the supported browsers, on the company network and over the VPN |
| Q-2 | demonstration | a rule changed by the office manager on the test environment |
| C-1, L-1, P-1, U-1, U-2 | inspection | the deployment description, the data retention job, the help page and the guide |
| E-1, E-2 | demonstration with users | 5 employees, among them a screen reader user |
| AC-1 | trial use | the head office, a week |

### Acceptance

| Id | Requirement | Priority | Criticality | Rationale | Traces to |
|---|---|---|---|---|---|
| AC-1 | The office manager accepts the service after a week of trial use in the head office | must | high | the facility owner accepts the service | StR-10 |

### Site adaptation

Not applicable: the service runs at a site of its own and nothing is adapted per site.

### User documentation and training

| Id | Requirement | Priority | Criticality | Rationale | Traces to |
|---|---|---|---|---|---|
| U-1 | A help page explains how a room is booked | should | low | no training is planned for employees | StR-3 |
| U-2 | The office manager gets a guide to keeping rooms and reading the cost report | must | low | the manager keeps the rooms | StR-8 |

### User operations

| Id | Requirement | Priority | Criticality | Rationale | Traces to |
|---|---|---|---|---|---|
| O-1 | The office manager adds, changes and closes rooms without a restart of the service | must | low | rooms change during refurbishment | StR-9 |

### Delivery and upkeep

| Id | Requirement | Priority | Criticality | Rationale | Traces to |
|---|---|---|---|---|---|
| P-1 | The service is delivered as a container image, kept in the image registry of the company, with a deployment description | must | low | the platform runs containers only and takes its images from there | StR-11 |
| P-2 | An update keeps the bookings and causes at most 5 minutes of downtime out of working hours | must | high | updates must not cancel meetings | StR-6 |
````

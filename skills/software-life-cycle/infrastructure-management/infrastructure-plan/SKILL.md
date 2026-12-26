---
name: infrastructure-plan
description: Forms and keeps the infrastructure plan - how the environments, servers, pipelines, tools, devices and workplaces of a project or an organization are set up, changed and developed further, by which principles, in which steps, by whom and at what cost -, the infrastructure strategy, the development environment plan, the plan of delivery and support (logistics support plan) and of safety at work included, what it holds, its states, how it is checked, and an example. Use when the environment of a new project is planned; when a build server, a repository host or a tracker is to be replaced or moved; when an office or a workshop is fitted out or made safe; when equipment goes to several places; when it is settled which tools and platforms are used and where that is to go in the next years; when work is no longer to hang on a single machine. Not for bringing the product into use, for the load a service has to carry, for the work on the product, for what a tool has to be able to do, nor for ordering from a supplier.
metadata:
  sdlc-refines: infrastructure-management
  sdlc-level: work-product
---

# Infrastructure plan

Force: a bare imperative is a duty - the work is wrong or harmful without it; "you should" lets you depart with a stated reason; "you may" grants a permitted option, not a duty.

This skill refines `infrastructure-management` for its work product, the infrastructure plan - "the plan" below: how what the work is done with comes to be what it has to be, and stays so.
It takes the form the project keeps its plans in, such as a page, a chapter of the project plan or an issue with its steps.
The infrastructure strategy, the development environment plan, the logistics support plan and the plan of occupational safety are parts of it, and may stand apart from it.
The infrastructure requirements, the installation plan, the capacity plan, the acquisition plan and the project plan are other work products.
The terms and the tasks of `infrastructure-management` apply to it; the rules below add what concerns the plan itself.

## Before the work

1. Where the rules of `infrastructure-management` are not in the conversation, load that skill first.
2. Before your next edit or other act that changes or judges something, such as a commit, a finding of a review or an assessment, decide for each reference file of this skill named under a condition whether that condition holds, by what you have read and what you will do.
3. Write the decisions in a message to the user before that act, not in your final message: a line for each reference file with its skill, its name, yes or no, and the reason.
4. Read each file with yes by its path in the folder of its skill, not as a skill.
5. Do not edit, change or judge anything until you have written these lines and read these files.
6. Where the condition of a file you have not read comes to hold later, or a rule you carry out refers to that file, read it before going on.
7. Where the condition of a file holds, apply its rules in addition to those of this file.

## Purpose

The plan sees to it that what the work needs is there when the work begins, and that a change of it stops nobody without warning.
It serves the outcomes requirements defined, elements specified, elements obtained and elements implemented.
It is read by those who set things up, by those whose work rests on them, and by whoever grants the money.

## Content

Hold in the plan each element below whose condition holds, complete as its last column states.
For a single tool or a single environment, an issue with the steps is enough.
Where only a part is asked for, such as a strategy or the safety of a workshop, hold the elements that part needs.
An element that stands elsewhere, such as in the infrastructure requirements, needs only a reference.

| Element | Required where | Complete when it holds |
|---|---|---|
| Identification | always | what the plan covers and until when, its version or its date, its state, and who decides on it |
| Aim | always | what is to be better or possible afterwards, for whom, and by what one tells |
| Present state | something is there already | what there is, what of it stays, and what is wrong with it |
| Strategy | the plan covers more than a single change | the principles by which elements are created, changed, replaced and given up, such as what is run by oneself and what by others, and where it all is to stand in the years ahead |
| Alternatives | another way was open | the ways weighed, by what, and the reason for the one taken |
| Elements | always | each element to be set up, changed or withdrawn, with the configuration planned for it, as far as it bears on what the element does, how fast, how safe, how secure and how available it is |
| Places | rooms are fitted out, or equipment needs a place | which places, how the space is divided, where what stands, and what the place gives, such as power, cooling, network, light and bearing load |
| Workplaces | people get a workplace or another one | what each workplace has, such as its equipment, its programs and its means to talk with others, and what a single person needs beyond that |
| Rules from outside | a rule, a contract, a landlord or an insurer asks something of the infrastructure | each, and how it is met |
| Safety at work | people can be hurt or fall ill by the place or the equipment | each danger, what is done against it, who does it, and who has to be shown something before they begin |
| Surroundings | the infrastructure can harm what is around it, such as by noise, heat or waste | what, and what is done about it |
| Delivery and support | elements stand in several places, are brought there, or are looked after with others | each place, how things get there, whom to reach on each side, how what is delivered is accepted, and what protects it on the way and there |
| Move | work or data goes over from something in use | what goes over, in which order, how it is tried before, how long the old and the new run side by side, until when one can go back, and what becomes of the old |
| Backup and recovery | an element holds what cannot be made again, or work stops without it | how it is backed up, and how the work goes on when the element is lost |
| Interruption | the work of others is disturbed | when, for how long, and how they hear of it |
| Steps | always | each step with who does it, by when, what it waits for, and how one sees that it is done; and the day by which the work needs the element |
| Cost | the plan takes money | what is paid once and what goes on, what the figures rest on, and who grants it |
| Afterwards | always | who keeps each element in order from then on, and where the plan holds a strategy, when that is looked at again |

## States

```mermaid
stateDiagram-v2
    [*] --> Draft: Form
    Draft --> Draft: Ask again
    Draft --> InForce: Put in force
    InForce --> InForce: Revise
    InForce --> Completed: Complete
    InForce --> Stopped: Stop
    Draft --> Dropped: Drop
    Completed --> [*]
    Stopped --> [*]
    Dropped --> [*]
    InForce: In force
```

| State | The plan |
|---|---|
| Draft | is being formed, and nothing is bought, moved or switched off by it |
| In force | is what the elements are set up and developed by |
| Completed | has nothing left to do, and is kept, since it tells why things are as they are |
| Stopped | was given up on the way, with what had been set up either taken into use or taken down |
| Dropped | was given up before it came into force, and is kept with the reason |

## Transitions

Move the plan between its states only by the transitions below.

| Transition | Performed by | Starts when | Completed by |
|---|---|---|---|
| Form | the agent | a project needs an environment, an element is to be replaced or moved, it is asked where the infrastructure is to go, or something is being set up and nobody has written down how | a draft holding the elements known, with what is already set up or paid entered as such |
| Ask again | the agent | no decision has come by the day the first step needs one | the one who decides told what waits and by when it is too late, or the steps moved with those who rely on them told |
| Put in force | the party that decides on the infrastructure; the agent, who records the decision | the draft passes the checks below, those whose work it touches have read it, and it is presented for the decision | the decision recorded with the money granted, and everyone who has a step told |
| Revise | the party that decides on the infrastructure; the agent, for a date nobody else waits for | a step cannot be done as planned, a trial fails, money is cut, or the work comes to need something else | the change with its reason, the steps already taken checked against it, and those who wait for a changed step told |
| Complete | the agent, on the word of whoever answers for the infrastructure | each step is done, or was taken over by a later plan | the end recorded, the cost compared with the plan, what is left in the description of the infrastructure, and the old elements gone or named with their last day |
| Stop | the party that decides on the infrastructure; the agent, who records it | what the plan was for is no longer wanted, or cannot be reached | the reason recorded, each element begun taken into use or taken down, orders called off, and those who relied on the plan told what they work with instead |
| Drop | the party that decides on the infrastructure; the agent, who records it | the draft is no longer wanted | the reason recorded |

## Work

Do the work on the plan by the tasks of `infrastructure-management`; the steps below add what forming and keeping it need.

| Step | What the agent does |
|---|---|
| Backwards from the need | Begin with the day the work needs the element, and leave time before it for a trial and for a trial that fails |
| What stops everyone | Look first for the element whose loss stops the most people, and for what only a single person can set up |
| The least new | Change or extend what is there before you plan something new |
| Old one last | Plan to switch the old element off only after the new one has carried the real work |
| Move in parts | You should move a part that can be spared first, and the rest once it has gone well |
| Whole cost | Count what an element costs to keep, the time of those who look after it included, and not only its price |
| Strategy that decides | Write a principle so that it settles the next case, and leave out what everyone would agree with anyway |
| On site | Look at the room, the power and the way in, or ask someone who is there, before you plan for a place |
| Who else | Ask whoever has to give an access, a cable or an hour of theirs before you put it into a step |

## Checks

Check the plan by the criteria below.

| Criterion | What the agent does |
|---|---|
| Content | Check that each element whose condition holds stands in the plan, complete as Content states |
| Meets what is asked | Check that what is planned meets each of the infrastructure requirements, or names the one it does not |
| In time | Check that each element is there, tried, on the day the work needs it |
| Never without | Go through the steps in their order, and check that at each moment the work has something to go on with or knows of the interruption |
| Way back | Check that up to the step that ends it, one can go back |
| Sums | Check the costs by adding them up, and against what was granted |
| Agrees with the strategy | Check each element against the principles of the strategy, and name the reason for each exception |
| Nobody hurt | Check with someone who works there that each danger they know stands in the plan |

## Relations

| Work product | Relation to the plan |
|---|---|
| the infrastructure requirements | say what the elements have to be able to do |
| the infrastructure description | shows what is there; the plan says what is to change, and the description follows it |
| the project plan | plans the work on the product, and takes from the plan when its environment is ready |
| the installation plan | brings the product into the environment where it is used |
| the capacity plan | says how much load a service has to carry and when more is added |
| the acquisition plan | says from whom and on which terms something is obtained that the plan needs |
| the resource request | asks for the money or the time where the plan does not get them by its own approval |
| the infrastructure servicing record | holds the servicing of the elements once they are in use |
| the recovery plan | brings a service or data of the customers back after a disaster |
| the information security plan | sets what protects the elements |
| the organization strategy | gives the aims and the limits the strategy of the infrastructure keeps to |
| the risk record | holds a risk the plan answers or brings |

## Example

Where you form the plan and the project sets no form of its own, read `references/example.md` and follow its form.

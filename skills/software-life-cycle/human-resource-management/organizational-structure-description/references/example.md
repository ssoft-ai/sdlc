# Typical organizational structure description

The first example is the page of a small company, the second the roles of a small open project.
Follow the form of the one nearest to the work: who leads whom, then what each role answers for and may decide.
Leave out an element whose condition does not hold.
Replace the content with that of the organization at hand.

`````markdown
# Who does what

Weber Hotel Software. Version 3, 2027-08-02, kept by Olga Smirnova. In force from this day by the decision of Jonas Weber of 2027-07-30.
Changed since version 2 of 2027-06-14: Nora Lindqvist has a share of the night duty; Halden Mobile builds the arrivals app.

You look for the one who can say yes, or who can help? Start with the second table.

```mermaid
flowchart TD
    J[Jonas Weber<br>leads the company] --> B[Booking API<br>Olga Smirnova]
    J --> T[Terminal<br>Jonas Weber]
    J --> C[Calendar<br>Jana Kovac]
    J --> P[Platform<br>Jonas Weber]
```

## The teams

| Team | Is there for | Led by | In it | Has to be able to |
|---|---|---|---|---|
| Booking API | bookings, the booking pages, and the hotels that use them | Olga Smirnova | Petr Ivanov, Elena Volkova, Nora Lindqvist | run a service day and night; change its database; write to hotels; payments |
| Terminal | guests who arrive at night | Jonas Weber | Lena Brandt | devices, and programs for them |
| Calendar | the calendar the hotels plan with | Jana Kovac | see the page of the team | programs for the browser |
| Platform | servers, network and backups for all | Jonas Weber, until someone is found | see the page of the team | run servers |

Each team decides itself how it works and writes it down under "How we work" of its product.

## Who answers for what

| Role | Who | Answers for | May, without asking | Stands in |
|---|---|---|---|---|
| Leads the company | Jonas Weber | the people, the money, the quality of all we do | hire, sign contracts, stop a product | Olga Smirnova, except for contracts |
| Answers for the Booking API | Olga Smirnova | its content, its dates, what we promise the hotels, the data of the guests | approve a release, accept a risk, grant access | Petr Ivanov, for what cannot wait; Jonas Weber, for releases and complaints |
| Answers for the terminal | Jonas Weber | its content and its dates | the same for the terminal | Lena Brandt, for what cannot wait |
| Answers for the calendar | Jana Kovac | its content and its dates | the same for the calendar | see the page of the team |
| Answers for the platform | Jonas Weber, until someone is found | that the servers run and the backups can be restored | move and restart servers after telling `#platform` | whoever has the week, in `#platform` |
| Builds and runs the Booking API | Petr Ivanov | its design, its database, its operation | decide on a design, put a release off for a fault | Elena Volkova |
| Develop the Booking API | Petr Ivanov, Elena Volkova and Nora Lindqvist | the changes they have taken on, from the issue to the release | merge what another person has reviewed | each other |
| Speaks with the hotels | Elena Volkova | support, the help pages, the notices | promise a day for an answer, not a function | Nora Lindqvist |
| On call for the Booking API | Petr Ivanov, Elena Volkova and Nora Lindqvist, a week each | the service at night, 555-0142 | do what the runbook says, close the booking pages, wake anyone of this table | Olga Smirnova, when the phone is not answered in 10 minutes |
| Keeps the shelf of shared parts | Elena Volkova | that they can be found and relied on | let a part in or drop it | Olga Smirnova |

Nobody approves their own change, whatever their role.

## When it concerns more than one

| | Decides | Is asked before | Hears it |
|---|---|---|---|
| a date moves that another team waits for | whoever answers for the product that is late | the team that waits, the same day | Jonas Weber |
| a change of the interface the calendar uses | Petr Ivanov | Jana Kovac | the hotels with a program of their own, from Elena Volkova |
| a person moves to another team, for a week or for good | Jonas Weber | the person and both teams | everyone |
| what we share between products | Jonas Weber, Olga Smirnova and Jana Kovac together | whoever uses the part | `#shelf` |
| money that is not in a plan | Jonas Weber | - | whoever asked |

Two who cannot agree within a day go to Jonas Weber together.

## How we work together

The calendar and the terminal get the interface of the Booking API and a test service. All get servers and backups from the platform.
Questions go into the channel of the team, `#booking`, `#terminal`, `#calendar` or `#platform`, and not to a single person. On Mondays each team writes there what moves and what it waits for.

**A group across the teams.** Jonas Weber, Olga Smirnova and Jana Kovac meet on the third Monday of January, April, July and October, on the quality goals and on what we share. It goes on until we decide otherwise.

**Outside.** Halden Mobile builds the arrivals app until November: Olga Smirnova speaks with them on the contract, Petr Ivanov on the interface. With ExamplePay speaks Petr Ivanov.

## Open

- Who leads the platform. Jonas Weber does until someone is found.
- Who answers for the content of the arrivals app after it is delivered on 2027-11-05. Petr Ivanov maintains it. Olga Smirnova proposes someone by 2027-10-18.

## Why it is so

A team for each product, and not one for development and another for support: whoever builds something hears from the hotels how it works. The price is that only two or three people know each product. That is why the last column of the second table counts.

Whoever takes or gives up a role tells Olga Smirnova, who changes this page, the rules for approval in the repository and the duty roster on the same day.
Of each of us it holds the name and the role. The rest is nobody's business here.
`````

The roles of a small open project, in the file `GOVERNANCE.md`:

````markdown
# Who decides here

As of 2027-04-12, in force by the agreement of the maintainers of that day (#57). Everyone named has agreed to stand here.

| Role | Who | Answers for | May |
|---|---|---|---|
| Lead | Marta | the direction, the releases | release; add and remove maintainers, after asking the others |
| Maintainer | Ivo, storage; Sanne, documentation | their area: each request there has an answer within a week | merge in their area |
| Contributor | everyone else | their own change | propose anything |

Nobody leads the maintainers in their area. Nobody merges their own change.
A change that touches several areas needs both maintainers. If they cannot agree within two weeks, Marta decides.
Marta is away: Ivo releases corrections, and nothing else.
Between both areas we talk in the issue, where everyone can read it. How a change is made stands in `CONTRIBUTING.md`.

A maintainer who does not answer for three months is asked, and then becomes a contributor again, with our thanks. The merge right ends the same day.
````

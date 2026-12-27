# Typical organizational structure description

Follow the form of the example below, and replace the content with that of the organization at hand.

````markdown
# Who does what

Weber Hotel Software, without the calendar, which has a page of its own. Since 2 August 2027, decided by Jonas Weber. Whoever takes or gives up a role tells Olga Smirnova, who keeps this page.

## Teams

| Team | Is there for | Led by | In it |
|---|---|---|---|
| Booking API | bookings, and the hotels that use them | Olga Smirnova, reports to Jonas Weber | Petr Ivanov, Elena Volkova, Nora Lindqvist |
| Terminal | guests who arrive at night | Jonas Weber | Lena Brandt |
| Platform | servers and backups for all | nobody yet; Jonas Weber until then | Marek Dahl, Ida Holm |

## Roles

| Role | Who | Answers for | May, without asking | Stands in |
|---|---|---|---|---|
| Company | Jonas Weber | people, money, contracts | hire, sign, stop a product | Olga Smirnova, except for contracts |
| Product Booking API | Olga Smirnova | its content and dates, the data of the guests | approve a release, grant access, spend up to 500 EUR | Petr Ivanov; Jonas Weber, for releases |
| Technology Booking API | Petr Ivanov | its design, its database | decide on a design, put a release off for a fault | Elena Volkova |
| Hotels | Elena Volkova | support, notices | promise a day for an answer, not a function | Nora Lindqvist |
| Night duty, 555-0140 | by the roster in `#booking` | the service at night | do what the runbook says, close the booking pages, wake anybody named here | whoever has the next week; after 10 minutes it rings at Olga Smirnova's |
| Product Terminal | Jonas Weber | its content and dates | approve a release | Olga Smirnova |
| Terminal | Lena Brandt | its programs and devices | decide on a design, take it out of service for a fault | Petr Ivanov, for taking it out of service |
| Platform | Jonas Weber, until somebody leads it | that servers run and backups can be restored | restart a server after telling `#platform` | whoever has the week, named in `#platform` |

Everybody else answers for the changes they take on. Nobody approves their own change.

## Between roles

| | Decides | Is asked before | Is told |
|---|---|---|---|
| a date moves that another team waits for | whoever answers for the late product | the team that waits | Jonas Weber |
| the interface the terminal uses changes | Petr Ivanov | Lena Brandt | the hotels with a program of their own |
| somebody helps in another team | Jonas Weber | the person and both teams | everybody |

Those who cannot agree within a day go to Jonas Weber together.

## Working together

The terminal gets the interface and a test service from the Booking API, both their servers from the platform. Questions go into the channel of the team, `#booking`, `#terminal` or `#platform`. With ExamplePay speaks Petr Ivanov.
````

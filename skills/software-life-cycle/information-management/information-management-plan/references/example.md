# Example of an information management plan

Follow the form of the example nearest to the work.
Leave out an element whose condition does not hold.
Replace the content with that of the project at hand.

The plan of a small service, a section of its rules for contributors:

````markdown
## Documentation

Version of 2026-11-23, by the decision of Olga Smirnova. New: the wiki is gone; what still held is in `docs/`.
Covers what we write ourselves. The platform team keeps its own pages; we link to them and copy nothing.

| | Tells | For | Where | Kept true by |
|---|---|---|---|---|
| README | what the service is and how to start with it | whoever finds the repository | `README.md` | whoever changes what it says |
| interface | what each request takes and gives | hotels and the calendar team | `docs/api.md` | whoever changes the interface |
| help pages | how the front desk works with the bookings | staff of the hotels | `site/help/` | Elena Volkova |
| runbook | what to do when something fails | whoever is on call | `docs/runbook.md`, and a copy on the file server, `files/runbooks/booking.md` | Petr Ivanov |
| decisions | why it is as it is | us | `docs/decisions/` | whoever decides; a new one replaces an old one |
| changelog | what changed for its users | hotels | `CHANGELOG.md` | whoever makes the change |
| issues | what is to be done or was found | us and the hotels | the tracker | whoever works on them |

**When two of them differ**, the interface counts for what a request does, and the newest decision for why. Correct the other one at once.

**Form.** Markdown written by hand, as the page beside it. Decisions and issues have a template. English; the help pages also in German. The README links to all the others.

**Changing.** In the same merge request as the code, and reviewed with it. A help page is also read by someone from support. No other approval.
The history of the repository tells the versions apart. When a request of the interface changes, Elena Volkova writes to the hotels.

**Kept safe.** Nobody can change `main` without a merge request. The platform team backs up the repository and the tracker each night.

**Not in here:** passwords, keys, names of guests, not in an example either. More in "How we protect the data".

**Looking through.** With each new main version Elena Volkova looks through everything but decisions and issues: does it still hold, does anyone read it? Last on 2026-11-16: 4 pages corrected, 11 removed.

**Keeping.** All of it as long as the repository. Mail with the hotels 3 years, by the agreement. Olga Smirnova decides when a page goes; what still holds moves first.
````

The part of a plan agreed with a customer that lists the documents of a delivery:

````markdown
# Documents of the delivery "Room booking service 2.0"

Version 1.1, 2027-01-22, agreed with Maria Sokolova for the customer on 2027-01-25. Change: the document "Moving the data" added at the customer's wish.

All are for version 2.0 of the service, and meet the documentation requirements of the agreement. The guides let the office manager and the IT department do each of their tasks without us; the test report shows for each requirement of the agreement whether it is met.

| Document | For | Contents by | Writes | Checks | Draft | Accepted |
|---|---|---|---|---|---|---|
| Guide for the office manager | office manager | the customer's template T-4 | Ivan Petrov | the office manager, by doing each task | 2027-02-19 | 2027-03-05 |
| Installation guide | the customer's IT department | version 1, changed | Ivan Petrov | the IT department, by an installation | 2027-02-26 | 2027-03-12 |
| Moving the data | the customer's IT department | agreed on 2027-02-05 | Ivan Petrov | Anna Kuznetsova, on a copy of the data | 2027-02-26 | 2027-03-12 |
| Test report | Maria Sokolova | our own form | Anna Kuznetsova | Maria Sokolova | 2027-03-12 | 2027-03-19 |

Each comes as a PDF and as its source, in the customer's place `Delivery 2.0`; Ivan Petrov tells Maria Sokolova by mail that it is there.
Maria Sokolova answers a draft within 5 working days, and accepts a document in writing.
The guide describes the version delivered; when the program changes after the draft, the guide changes with it before the acceptance.
We keep the sources and the acceptances 5 years after the end of the support, the customer as it sees fit.
````

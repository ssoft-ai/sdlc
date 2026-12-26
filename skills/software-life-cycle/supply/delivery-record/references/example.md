# Examples of a delivery record

Follow the form of the example nearest to the work.
Leave out an element whose condition does not hold.
Replace the content with that of the delivery at hand.

The record of a firm that built an app for a customer, with what passed to the customer:

````markdown
# Delivery of the arrivals app to Weber Hotel Software

Halden Mobile, kept by Ingrid Halden. By points 3, 4 and 8 of the contract of 2027-08-02. **Concluded on 2027-11-19.** Weber has a copy.

**Version 1.0.1 is with Weber and is theirs. Halden still corrects faults until 2028-11-19.**

## What was delivered

| | 1.0.0 | 1.0.1, which corrects A-3 |
|---|---|---|
| Approved by | Ingrid Halden, 2027-11-04, after the tests of Tomas Lind | Ingrid Halden, 2027-11-11 |
| The app for Android and iOS | build 33 | build 34 |
| Source code with its tests | tag `v1.0.0` | tag `v1.0.1` |
| Guide to build and release it | `docs/release.md` in the tag | the same, unchanged |
| List of the components of others, 23, with their licences | `docs/components.md` in the tag | the same, unchanged |
| Sent | 2027-11-05, 09:20 | 2027-11-11, 08:45; Petr Ivanov told the evening before |
| Received by | Petr Ivanov, 2027-11-05, 10:05, by mail | Petr Ivanov, 2027-11-11, 09:30, by mail |

**Where to:** the app into the test channel of both stores, under the accounts of Weber; everything else into Weber's repository `arrivals-app`.
**How:** each over its own access of Tomas Lind, with a second factor. The tags are signed, and the page "About" of the app shows the version and the build.

Petr Ivanov confirmed on 2027-11-05 that both builds can be installed and that the guide and the list are there. That says that it arrived. Whether it is as agreed says Weber's record of the acceptance.

## What was missing

Nothing of the contract. For A-4, too slow on Android 11, a version 1.0.2 follows by 2027-12-17, as agreed on 2027-11-18. It gets a record of its own.

## What passed to Weber

| | Since | By |
|---|---|---|
| all rights to the app, its code and its documents | the day each part was delivered, the last on 2027-11-11 | point 8 of the contract |
| answering for the app | 2027-11-19 | the acceptance by Olga Smirnova |
| the accounts in the stores, the repository | were Weber's from the start | point 5 |

## What stays with us

- The correction of faults, free of charge, until 2028-11-19.
- For that, access to the repository, the test service and the test channel for Ingrid Halden and Tomas Lind, until the contract ends. Weber withdraws it then.
- A copy of the code on our computers, as long. We have no data of guests; we worked with made-up ones.

The bill for the second part went out on 2027-11-05. The third went out on 2027-11-19.
````

The lines on a release for anyone who runs it, in the issue of the release:

````markdown
**Delivered: Booking API 2.0.0**, 2027-02-02, by Petr Ivanov, as approved above.

- `registry.example.com/booking-api:2.0.0`, digest `sha256:91c4e07b...`, signed with our key. For every hotel that runs it on its own server.
- With it, on the help page: the guide "Installing the Booking API 2.0" and the changelog.
- Published at 13:40 by pipeline 5466. Elena Volkova fetched it at 14:05 from outside our network; digest and signature are right.
- 14:30: mail to the administrators in `files/own-servers`. The Seeblick confirmed on 2027-02-03 that it has the image and the guide.

Not in it: nothing is missing. When a hotel installs it, it decides itself.
````

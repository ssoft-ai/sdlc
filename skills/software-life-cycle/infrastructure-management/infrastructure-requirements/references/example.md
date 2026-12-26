# Typical infrastructure requirements

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# What our build servers have to do

Version 1, agreed by Jonas Weber on 19 January 2028.

Whatever goes to a hotel is tested, built and published here, by the developers of all three teams. `build-1`, our only server, is fast enough. When its power supply burnt on 11 January, nobody could build for 30 hours, and no correction could have gone out.

## What is to be made

A second place to build, and both set up from the repository. The repository host, the registry and staging stay as they are. Marek Dahl and Petr Ivanov hand it over by 3 March 2028. It may cost 500 EUR once and 50 EUR a month, and may not stand in the data centre North beside `build-1`.

## What they have to do

| | | | Shown by |
|---|---|---|---|
| B-1 | 9 of 10 changes have their result within 15 minutes, three at once, as in December by the log | must | a week's times, three started together, Petr Ivanov |
| B-2 | When a server fails, building goes on within an hour, two at once; only running jobs are lost | must | `build-1` switched off in a quiet hour, Marek Dahl |
| B-3 | Both build with the same tool versions | must | the lists of versions compared, Petr Ivanov |
| B-4 | The signing key reaches only the job of a release | must | an ordinary change tries to read it, Elena Volkova |
| B-5 | Neither can be reached from the internet | must | a look from outside, Elena Volkova |
| B-6 | Somebody new to it sets one up from the repository within 2 hours | must | Nora Lindqvist, by the page alone |
| B-7 | On working days, 08:00 to 18:00, a fault is taken up within an hour | must | the list of faults, a quarter after the start, Marek Dahl |
| B-8 | Work that stops the building is told a day before | should | the same |

---

# Repair of `build-1`

To Ferrant Computers, from Marek Dahl, 555-0160. 11 January 2028, 12:10, as asked for by telephone at 11:30.

- **Server:** TowerLine 440, number TL4-20771, data centre North. I let you in and stay.
- **Fault:** since 09:20 no lamp and no fan, on another outlet either.
- **Afterwards** it starts by itself when the power comes back, and runs two hours under full load; I start the test.
- **Part:** a power supply its maker names for it.
- **The disks stay in it, unchanged.** If one has to go, stop and ask me.
- **Cost:** up to 400 EUR; above that call me first.
- **By** 12 January, 18:00. If you cannot, tell me today.
````

# Typical infrastructure description

Follow the form of the example below, and replace the content with that of the project at hand.

````markdown
# Where we build

In place. Kept true by Petr Ivanov, who held it against both machines on 1 March 2028. A printed copy hangs in the workshop, in case the repository host is gone.

## How it hangs together

Here the products of our three teams are built, tested and published. It ends at the registry; how an image gets into use stands in the guide of each product.

```mermaid
flowchart LR
    D[you] -->|push, tag| H[repository host]
    B[build-1, build-2] -->|ask for jobs, send logs| H
    B -->|image| R[registry]
```

Nothing can reach the machines from the internet.

## The parts

| | What it does, where | When it is gone | Looked after by |
|---|---|---|---|
| repository host | keeps code, logs and secrets, gives out jobs; platform, North | nobody can merge or build: commit on your computer, and push later | platform team, 555-0160 day and night |
| `build-1` | 4 jobs at once; our own server, North | you wait longer, as `build-2` goes on | Marek Dahl, else `#platform` |
| `build-2` | 2 jobs at once; rented, South | you wait longer | the same |
| registry | keeps the images; platform, North | no release, and no service can be started anew; running ones go on | platform team |

## What you want to do

**See why your build failed.** Open the red cross in the merge request. If "Retry" fails on both machines, look into your change; if on one only, write to `#platform`.

**Build something new.** Copy `.pipeline.yml` from `shelf`; name no machine in it. With the first push the job stands under "Pipelines".

**Add a program.** Put it into the image your job runs in; the machines have Docker and nothing else.

**Change a setting.** Send a merge request to `build-config`; once the platform team has approved it, both machines have it within the hour.

**Renew the image all jobs start from**, with the role `platform-admin` from the platform team. A fault in it stops the jobs of all three teams at once, so:

1. Build it under the tag `next`.
2. Let the job of `shelf` run with `next`; it is green.
3. Move the tag `current` to it. The next job of each team starts from it; moving the tag back undoes it.

## What does not show

- `machines.yml` in `build-config` counts; each night a job tells `#platform` where a machine differs.
- A job ends after 30 minutes, as one that hangs holds up the others.
- Only the job of a tag gets the signing key: with it anyone could give the hotels a false service.
- Programs for phones cannot be built here.

## Planned

When `build-1` gives out, it is not replaced; `build-2` builds alone.
````

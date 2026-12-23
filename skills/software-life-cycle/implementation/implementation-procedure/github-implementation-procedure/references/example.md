# Typical workflow

The example below builds and tests a small library written in C++ for each pull request and on the main branch, and keeps the packed result for two weeks.
Follow its form: the right to read alone; the commands a developer uses too, here the presets of the project; each action named by its hash; a name for each artifact; an end to each job that hangs and to each run that is overtaken.
Take the hashes and versions of the actions from their repositories, as those below grow old.
Replace the content with that of the project at hand.

`.github/workflows/build.yml`:

```yaml
name: build

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: ${{ github.event_name == 'pull_request' }}

jobs:
  build:
    runs-on: ubuntu-26.04
    timeout-minutes: 15
    strategy:
      fail-fast: false
      matrix:
        preset: [debug, release]
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - run: cmake --preset ${{ matrix.preset }}
      - run: cmake --build --preset ${{ matrix.preset }}
      - run: ctest --preset ${{ matrix.preset }}
      - name: Pack what was built
        run: |
          cmake --install build/${{ matrix.preset }} --prefix dist
          tar -czf telemetry.tar.gz -C dist .
      - uses: actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9 # v7.0.2
        with:
          name: telemetry-linux-${{ matrix.preset }}
          path: telemetry.tar.gz
          if-no-files-found: error
          retention-days: 14
```

The run is good when `gh run watch <run> --exit-status` ends with 0 and the run holds an artifact for each preset.

# Typical pipeline

The example below builds and tests a small library written in C++ for each merge request, on the main branch and on a branch without a merge request, and keeps the packed result for two weeks.
It makes no pipeline for a tag.
Follow its form: a pipeline for each push and not two; the commands a developer uses too, here the presets of the project; an image with its version; a report that is there after a failure too; an end to each job that hangs and to each pipeline that is overtaken.
Take the image and its version from the registry of the project, as the one below is made up.
Replace the content with that of the project at hand.

`.gitlab-ci.yml`:

```yaml
workflow:
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"
    - if: $CI_COMMIT_BRANCH && $CI_OPEN_MERGE_REQUESTS && $CI_PIPELINE_SOURCE == "push"
      when: never
    - if: $CI_COMMIT_BRANCH

default:
  image: registry.example.com/build/cpp:14.2
  interruptible: true

build:
  stage: build
  timeout: 15 minutes
  parallel:
    matrix:
      - PRESET: [debug, release]
  script:
    - cmake --preset "$PRESET"
    - cmake --build --preset "$PRESET"
    - ctest --preset "$PRESET" --no-tests=error --output-junit "$CI_PROJECT_DIR/report.xml"
    - cmake --install "build/$PRESET" --prefix dist
    - tar -czf "telemetry-$PRESET.tar.gz" -C dist .
  artifacts:
    paths:
      - telemetry-$PRESET.tar.gz
    reports:
      junit: report.xml
    expire_in: 2 weeks
```

The run is good when `glab ci get --merge-request=<number> --with-job-details` shows the status `success` with a `build` job for each preset, and each job holds its archive.

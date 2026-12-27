# Installing and packaging with CMake

| Step | What the agent does |
|---|---|
| Destinations | Give `install()` relative destinations, such as those of `GNUInstallDirs`, as an absolute one takes no notice of `--prefix` and of the root of a package |
| Prefix | Do not write `CMAKE_INSTALL_PREFIX` into an installed file or a destination, as the folder of the installation can be another |
| Include folders | Give the include folders of an exported target apart for the build and for the installation, by a `FILE_SET` of headers or by `BUILD_INTERFACE` and `INSTALL_INTERFACE` |
| Exported names | Export the targets with a namespace, such as `telemetry::`, and give the build an `ALIAS` of the same name, so that both ways of use are written alike |
| Dependencies of the package | Find by `find_dependency()`, in a package configuration file that then includes the file of the targets, each package a user of these targets needs: what they link with `PUBLIC` or `INTERFACE`, and what a static library links in any way |
| Paths of others | Link the exported targets to the targets of a dependency, not to the variables with its paths, as these hold only on the machine of the build |
| Version | Install a version file made by `write_basic_package_version_file`, with the compatibility the project promises, and with `ARCH_INDEPENDENT` where nothing is compiled |
| What the headers need | Give each definition and each language standard the installed headers rely on to the target with `PUBLIC` or `INTERFACE`, as a program built without them can read wrong values without a message |
| Tests and helpers | Keep the tests, and what was fetched for them, out of the installation, such as by `set(INSTALL_GTEST OFF)` before GoogleTest is made available |
| Libraries of a program | Install with a program the shared libraries it needs that its user does not have, such as by `RUNTIME_DEPENDENCIES` |
| Search path of a program | Where the system finds shared libraries by a path in the program, set `INSTALL_RPATH` relative to the program |

## Checks

| Criterion | What the agent does |
|---|---|
| Content | Install into an empty folder by `cmake --install <build folder> --prefix <folder>`; passed where it holds the files meant and no other, and nothing was written beside it |
| Library moved | Move the folder of an installed library, and build a small project that finds it by `find_package` and calls it; passed where it builds and runs |
| Program moved | Move the folder of an installed program, and start it with nothing of the build on the search path; passed where it runs |

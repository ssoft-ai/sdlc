# Typical build with CMake

The example below builds, tests and installs a small telemetry library.
Follow its form: the settings on the target; the ways of building as presets; the tests built only where the project is built by itself; what is fetched named by its hash; the package found by others under the name the build uses too.
Leave out the package where nothing is installed.
Replace the content with that of the project at hand.

The section of the readme:

````markdown
## Build

You need CMake 3.25 or later, Ninja and a compiler with `std::expected`: GCC 12, Clang 19 or Visual Studio 2022. The first build of the tests fetches GoogleTest from GitHub.

```sh
cmake --preset debug
cmake --build --preset debug
ctest --preset debug
```

The build is good when `ctest` ends with `100% tests passed`. The preset `release` builds what we deliver, with optimization and without assertions:

```sh
cmake --preset release
cmake --build --preset release
ctest --preset release
cmake --install build/release --prefix <folder>
```

`TELEMETRY_BUILD_TESTS=OFF` leaves out the tests. It is off where another project takes in the library.
````

`CMakeLists.txt`:

```cmake
cmake_minimum_required(VERSION 3.25)
project(telemetry VERSION 1.4.0 LANGUAGES CXX)

option(TELEMETRY_BUILD_TESTS "Build the tests" ${PROJECT_IS_TOP_LEVEL})

add_library(telemetry src/frame.cpp)
add_library(telemetry::telemetry ALIAS telemetry)
target_compile_features(telemetry PUBLIC cxx_std_23)
target_compile_options(telemetry PRIVATE
  $<IF:$<CXX_COMPILER_ID:MSVC>,/W4,-Wall;-Wextra>)
target_sources(telemetry PUBLIC FILE_SET HEADERS BASE_DIRS include FILES include/telemetry/frame.h)

if(TELEMETRY_BUILD_TESTS)
  enable_testing()
  add_subdirectory(tests)
endif()

include(GNUInstallDirs)
include(CMakePackageConfigHelpers)
install(TARGETS telemetry EXPORT telemetry-targets FILE_SET HEADERS)
install(EXPORT telemetry-targets NAMESPACE telemetry:: FILE telemetry-config.cmake
        DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/telemetry)
write_basic_package_version_file(telemetry-config-version.cmake COMPATIBILITY SameMajorVersion)
install(FILES ${PROJECT_BINARY_DIR}/telemetry-config-version.cmake
        DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/telemetry)
```

`tests/CMakeLists.txt`:

```cmake
include(FetchContent)
FetchContent_Declare(googletest
  URL https://github.com/google/googletest/releases/download/v1.17.0/googletest-1.17.0.tar.gz
  URL_HASH SHA256=65fab701d9829d38cb77c14acdc431d2108bfdbf8979e40eb8ae567edf10b27c)
set(CMAKE_COMPILE_WARNING_AS_ERROR OFF)
set(INSTALL_GTEST OFF)
set(gtest_force_shared_crt ON)
FetchContent_MakeAvailable(googletest)

add_executable(telemetry_tests frame_test.cpp)
target_link_libraries(telemetry_tests PRIVATE telemetry::telemetry GTest::gmock_main)

include(GoogleTest)
gtest_discover_tests(telemetry_tests)
```

`CMakePresets.json`:

```json
{
  "version": 6,
  "configurePresets": [
    {
      "name": "base",
      "hidden": true,
      "generator": "Ninja",
      "binaryDir": "${sourceDir}/build/${presetName}",
      "cacheVariables": { "CMAKE_COMPILE_WARNING_AS_ERROR": "ON" }
    },
    { "name": "debug", "inherits": "base", "cacheVariables": { "CMAKE_BUILD_TYPE": "Debug" } },
    { "name": "release", "inherits": "base", "cacheVariables": { "CMAKE_BUILD_TYPE": "Release" } }
  ],
  "buildPresets": [
    { "name": "debug", "configurePreset": "debug" },
    { "name": "release", "configurePreset": "release" }
  ],
  "testPresets": [
    {
      "name": "base",
      "hidden": true,
      "output": { "outputOnFailure": true },
      "execution": { "noTestsAction": "error" }
    },
    { "name": "debug", "inherits": "base", "configurePreset": "debug" },
    { "name": "release", "inherits": "base", "configurePreset": "release" }
  ]
}
```

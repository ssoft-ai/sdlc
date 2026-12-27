# A typical C++ component

The example below is a component of a small telemetry library: a unit that takes a frame from the bytes received from a device.
Follow its form: a header that compiles on its own and holds only what the users need; the failures as a closed set, in the form the project reports them; the constants and the helper hidden in the source file; each size checked before the access it protects.
It is written in C++23. Where the build sets an older standard or the project throws exceptions, report the failures as the project does, not by `expected`.
The views it returns refer to the input, as its callers keep the input as long as they use the frame. Where a caller can free the input earlier, return objects that own their data, such as a `string` or a `vector`.
Replace the content with that of the code at hand.

`include/telemetry/frame.h`:

```cpp
#pragma once

#include <cstddef>
#include <expected>
#include <span>

namespace telemetry {

enum class FrameError { incomplete, too_long };

struct Frame {
    std::span<const std::byte> payload;
    std::span<const std::byte> rest;
};

[[nodiscard]] std::expected<Frame, FrameError> parse_frame(std::span<const std::byte> input);

}  // namespace telemetry
```

`src/frame.cpp`:

```cpp
#include <telemetry/frame.h>

namespace telemetry {
namespace {

constexpr std::size_t header_size{2};
constexpr std::size_t max_payload_size{1024};

std::size_t payload_size(std::span<const std::byte, header_size> header) {
    return (std::to_integer<std::size_t>(header[0]) << 8) | std::to_integer<std::size_t>(header[1]);
}

}  // namespace
}  // namespace telemetry

std::expected<telemetry::Frame, telemetry::FrameError>
telemetry::parse_frame(std::span<const std::byte> input) {
    if (input.size() < header_size) {
        return std::unexpected{FrameError::incomplete};
    }
    const std::size_t size{payload_size(input.first<header_size>())};
    if (size > max_payload_size) {
        return std::unexpected{FrameError::too_long};
    }
    const auto body{input.subspan(header_size)};
    if (body.size() < size) {
        return std::unexpected{FrameError::incomplete};
    }
    return Frame{.payload = body.first(size), .rest = body.subspan(size)};
}
```

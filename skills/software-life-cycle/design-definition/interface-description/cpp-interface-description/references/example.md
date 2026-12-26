# A typical public header

The example below describes the interface of a component of a small telemetry library: it takes a frame from the bytes received from a device.
Follow its form: what holds for the library at the namespace; at each declaration only what its types leave open; how long the views live; what each failure means and what to do; an example that compiles.
The comments are in the form of Doxygen.
Replace the content with that of the interface at hand.

`include/telemetry/frame.h`:

```cpp
/// @file
/// @brief Taking the frames out of what a telemetry device sends.

#pragma once

#include <cstddef>
#include <expected>
#include <span>
#include <string_view>

/// @brief Reading of the data of telemetry devices.
///
/// Within a major version a program that compiled goes on compiling.
/// It is to be built anew with each version, as the layout of the types may change.
/// Every function may be called from several threads at once.
namespace telemetry {

/// @brief The version of the library these headers belong to.
inline constexpr std::string_view version{"1.4.0"};

/// @brief Why no frame was taken from the input.
///
/// The values stay the same within a major version.
enum class FrameError {
    incomplete,  ///< the input ends before the frame does; try again with more bytes
    too_long     ///< the length in the header is above 1024 bytes; the connection is out of step
};

/// @brief A frame, seen in the bytes it was taken from.
///
/// Both views stay valid as long as the bytes given to parse_frame() do.
struct Frame {
    std::span<const std::byte> payload;  ///< the content without the header; can be empty
    std::span<const std::byte> rest;     ///< what follows the frame; the input of the next call
};

/// @brief Takes the first frame from the bytes received.
///
/// A frame is a header of 2 bytes, holding the length of the payload with the high byte first,
/// and the payload.
/// Bytes after the frame are no error.
///
/// @code
/// const auto frame{telemetry::parse_frame(received)};
/// if (!frame && frame.error() == telemetry::FrameError::incomplete) {
///     return read_more();
/// }
/// @endcode
///
/// @param input the bytes received so far, from the start of a frame on; can be empty
/// @return the frame, or why there is none; the input is not changed in either case
[[nodiscard]] std::expected<Frame, FrameError> parse_frame(std::span<const std::byte> input);

}  // namespace telemetry
```

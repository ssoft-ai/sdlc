# A typical test file

The example below holds the unit tests of a function that takes a frame from the bytes received from a device: a length of 2 bytes, at most 1024, then the payload of that length.
Follow its form: a suite named after the unit; a name stating the condition and the outcome; the input, the call and the evaluation apart; `ASSERT_*` before the value is accessed; the rejected inputs in a table, each with its name; the limits written from the requirement, not taken from the code.
Replace the content with that of the test at hand.

```cpp
#include <telemetry/frame.h>

#include <gmock/gmock.h>
#include <gtest/gtest.h>

#include <array>
#include <cstddef>
#include <ostream>
#include <vector>

namespace telemetry {

static void PrintTo(FrameError error, std::ostream* os) {
    *os << (error == FrameError::incomplete ? "incomplete" : "too_long");
}

namespace {

using ::testing::ElementsAre;
using ::testing::IsEmpty;

constexpr std::byte operator""_b(unsigned long long value) { return static_cast<std::byte>(value); }

TEST(ParseFrameTest, SplitsLongerInputIntoPayloadAndRest) {
    constexpr std::array input{0x00_b, 0x02_b, 0x07_b, 0x08_b, 0x09_b};

    const auto frame{parse_frame(input)};

    ASSERT_TRUE(frame.has_value()) << ::testing::PrintToString(frame.error());
    EXPECT_THAT(frame->payload, ElementsAre(0x07_b, 0x08_b));
    EXPECT_THAT(frame->rest, ElementsAre(0x09_b));
}

TEST(ParseFrameTest, AcceptsPayloadOfMaximumSize) {
    std::vector input(2 + 1024, 0x00_b);
    input[0] = 0x04_b;

    const auto frame{parse_frame(input)};

    ASSERT_TRUE(frame.has_value()) << ::testing::PrintToString(frame.error());
    EXPECT_EQ(frame->payload.size(), 1024U);
    EXPECT_THAT(frame->rest, IsEmpty());
}

struct RejectedInput {
    const char* name;
    std::vector<std::byte> bytes;
    FrameError error;
};

void PrintTo(const RejectedInput& input, std::ostream* os) { *os << input.name; }

class ParseFrameRejectionTest : public ::testing::TestWithParam<RejectedInput> {};

TEST_P(ParseFrameRejectionTest, ReportsReason) {
    const auto frame{parse_frame(GetParam().bytes)};

    ASSERT_FALSE(frame.has_value());
    EXPECT_EQ(frame.error(), GetParam().error);
}

INSTANTIATE_TEST_SUITE_P(Inputs, ParseFrameRejectionTest,
                         ::testing::Values(RejectedInput{"Empty", {}, FrameError::incomplete},
                                           RejectedInput{"PartOfHeader", {0x00_b}, FrameError::incomplete},
                                           RejectedInput{"PartOfPayload", {0x00_b, 0x02_b, 0x07_b}, FrameError::incomplete},
                                           RejectedInput{"PayloadAboveMaximum", {0x04_b, 0x01_b}, FrameError::too_long}),
                         [](const auto& info) { return info.param.name; });

}  // namespace
}  // namespace telemetry
```

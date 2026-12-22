# C++ templates

| Step | What the agent does |
|---|---|
| Constraints | Constrain each type parameter by a concept that includes what the body uses, unless the template takes every type |
| Own concepts | Define a concept by the meaning of a type, with the whole set of its operations |
| Uses in a concept | State in a concept uses rather than signatures |
| Standard concepts | You should use a concept of the standard library where it fits |
| Ordered overloads | Build the concepts of overloads on each other by name, or make them exclude each other, so that no type matches overloads the compiler cannot order, as a trait or a `requires` expression repeated in place of a named concept gives no order |
| Specialization | Where the arguments select the variant, overload a function template rather than specialize it |
| Names of the standard library | Specialize in `std` only what the standard permits for a type of the program, such as `hash` |
| Forwarding | Pass a forwarding reference on by `forward`, and use it no more after that |
| Compile time | You should write a computation at compile time as a `constexpr` function with `if constexpr` rather than by recursive templates, unless the result is a type, and as `consteval` where it must run at compile time |
| Proof | State by `static_assert` that a class made to meet a concept meets it |

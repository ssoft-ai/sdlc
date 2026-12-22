# The boundary of C++ with C

| Step | What the agent does |
|---|---|
| Linkage | Declare `extern "C"` a function C calls by name, in a header C and C++ share, as nothing reports declarations that disagree |
| Exceptions | Let no exception leave a function C calls: catch every exception there and return the error in the form of C |
| Strings | Pass C a string that ends with a null character, such as by `c_str()`, as the data of a `string_view` need not end so |
| Buffers | Take the pointer and the length passed to C from the same container or `span` |
| Buffers from C | Put a pointer and a length received from C into a `span` at once |
| Handles | Put a handle received from C that the code has to release into an owner at once, such as a `unique_ptr` with a deleter or a class of its own |
| Errors | Read an error C keeps apart from the result, such as `errno` or that of `GetLastError()`, right after the call that sets it |
| Report of an error | Report such an error by the means the library uses, as an `error_code` of `generic_category()` for `errno` and of `system_category()` for another error of the operating system, such as that of `GetLastError()` |
| Callback data | Keep the object whose address C holds alive and in place until C can no longer use it |

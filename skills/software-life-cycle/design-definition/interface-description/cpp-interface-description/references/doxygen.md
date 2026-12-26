# The description made with Doxygen

| Step | What the agent does |
|---|---|
| Form | Follow the form of the comments and the commands the project uses, such as `///` with `@param` |
| File | Give each public header a comment with `@file`, as Doxygen otherwise leaves out its macros and its names outside a class and a described namespace, and says nothing |
| Namespace | Give each namespace a comment, in the same header each time, as Doxygen leaves out the names of one without it and says nothing |
| Parameters | Describe each parameter by `@param` and the result by `@return` where one of them needs words, as Doxygen reports a parameter left out beside a described one |
| Template parameters | Describe a parameter of a template by `@tparam` where its name and concept do not say enough, as Doxygen does not report a missing one |
| Deprecated names | Say by `@deprecated`, beside the attribute, what to use instead, as the pages do not show the message of the attribute |
| Groups | Where the project sorts its interface into groups, put each declaration into its group by `@ingroup` |
| Exceptions | Name each exception by `@throws` with its condition |
| Examples | Put an example between `@code` and `@endcode`, as text outside them is read as prose |
| Export macros | You should have Doxygen expand an export macro to nothing by `MACRO_EXPANSION`, `EXPAND_ONLY_PREDEF` and `PREDEFINED`, so that it does not stand in the declarations |
| Names not promised | Keep what is not promised out of the pages, such as by `EXCLUDE_SYMBOLS` for the namespace `detail` |
| Undocumented names | Set `EXTRACT_ALL` to `NO`, as Doxygen reports no undocumented name with `YES` |

| Criterion | What the agent does |
|---|---|
| Run | Run Doxygen with `WARN_AS_ERROR = FAIL_ON_WARNINGS`; passed where it ends with 0, as it ends with 0 after warnings otherwise |
| Every header seen | Look in the pages for each public header and its free functions; passed where all are there, as one that is left out brings no warning |

`WARN_NO_PARAMDOC = YES` reports a function with a comment but no word on its parameters or its result.
Set it only where the project wants each of them described, as it asks for a comment also where the declaration says enough.

Settings that report what is missing, with the paths and the extensions of the project put in:

```
INPUT                = include
RECURSIVE            = YES
FILE_PATTERNS        = *.h *.hpp
OUTPUT_DIRECTORY     = build/docs
GENERATE_LATEX       = NO
EXTRACT_ALL          = NO
WARN_IF_UNDOCUMENTED = YES
WARN_AS_ERROR        = FAIL_ON_WARNINGS
```

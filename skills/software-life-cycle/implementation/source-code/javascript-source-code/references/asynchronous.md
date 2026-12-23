# Asynchronous code in JavaScript

These rules add to those on concurrent and asynchronous code of `source-code`.

| Step | What the agent does |
|---|---|
| Every promise | Await each promise, return it or give it a `catch` before the code waits for something else, as a failure nobody handles by then ends a Node.js process, even where a later `await` stands in a `try` |
| Return inside `try` | Write `return await` inside a `try`, as its `catch` does not see the failure of a promise returned without `await` |
| Loops | Run an asynchronous step over a list by `for ... of` with `await`, or by `Promise.all` over `map()`, as methods such as `forEach()` and `filter()` do not wait |
| At the same time | Run steps that do not need each other by `Promise.all`, with a limit on how many run where the list can be long |
| Rest of the steps | Where the steps of a `Promise.all` must not go on after a failure of another, end them yourself, such as by an `AbortSignal` |
| Every result | Where the result of each step is needed, use `Promise.allSettled` |
| Functions given on | Where the caller of an `async` function takes no notice of its promise, such as an event emitter or `setTimeout`, have the function handle every failure itself |
| Event of an error | Give each stream and each other emitter of events that can fail a listener for `error`, or join streams by `pipeline`, as `pipe()` does not pass errors on |
| Time limit | Give a request a limit, such as by `AbortSignal.timeout()` |
| Answer of a server | Check `ok` or `status` of what `fetch` gives, as an answer such as 404 is no failure to it |
| Asked to wait | Where a server answers that it is busy, such as by 429 or 503, wait as long as its `Retry-After` says and try again a limited number of times, only where a repeated request does no harm |

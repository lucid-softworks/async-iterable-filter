# @lucid-softworks/async-iterable-filter

Lazily filter synchronous or asynchronous sources with sync or async
predicates. Evaluation remains sequential for ordered backpressure.

```ts
import { filterAsyncIterable } from "@lucid-softworks/async-iterable-filter";

const existing = filterAsyncIterable(ids, async (id) => database.has(id));
```

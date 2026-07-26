export type AsyncIterablePredicate<TValue> = (
  value: TValue,
  index: number,
) => boolean | PromiseLike<boolean>;

/** Lazily filters sync or async values with a sequential async predicate. */
export async function* filterAsyncIterable<TValue>(
  values: AsyncIterable<TValue> | Iterable<TValue>,
  predicate: AsyncIterablePredicate<TValue>,
): AsyncGenerator<TValue, void, undefined> {
  let index = 0;
  for await (const value of values) {
    if (await predicate(value, index)) {
      yield value;
    }
    index += 1;
  }
}

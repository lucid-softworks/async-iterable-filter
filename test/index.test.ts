import { describe, expect, it, vi } from "vitest";

import { filterAsyncIterable } from "../src/index.js";

async function collect<TValue>(
  values: AsyncIterable<TValue>,
): Promise<TValue[]> {
  const output: TValue[] = [];
  for await (const value of values) {
    output.push(value);
  }
  return output;
}

async function* asyncValues(): AsyncGenerator<number, void, undefined> {
  yield 1;
  yield 2;
  yield 3;
}

describe("filterAsyncIterable", () => {
  it("awaits predicates and passes source indexes", async () => {
    const predicate = vi.fn<(value: number, index: number) => Promise<boolean>>(
      async (value) => (await Promise.resolve(value)) % 2 === 1,
    );

    await expect(
      collect(filterAsyncIterable(asyncValues(), predicate)),
    ).resolves.toEqual([1, 3]);
    expect(predicate).toHaveBeenNthCalledWith(2, 2, 1);
  });

  it("accepts synchronous sources and predicates", async () => {
    await expect(
      collect(filterAsyncIterable(["a", "bb"], (value) => value.length > 1)),
    ).resolves.toEqual(["bb"]);
  });

  it("handles empty sources", async () => {
    await expect(collect(filterAsyncIterable([], () => true))).resolves.toEqual(
      [],
    );
  });
});

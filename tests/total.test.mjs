import assert from "node:assert/strict";
import { test } from "node:test";
import { totalOf } from "../src/total.mjs";

test("a total, with and without money off", () => {
  const lines = [{ cents: 1250, quantity: 2 }, { cents: 499, quantity: 1 }];
  assert.equal(totalOf(lines), 2999);
  assert.equal(totalOf(lines, 10), 2699);
  assert.equal(totalOf([]), 0);
});
test("all of the money off is nothing to pay", () => {
  assert.equal(totalOf([{ cents: 1250, quantity: 2 }], 100), 0);
});
test("a percentage that isn't one is refused", () => {
  assert.throws(() => totalOf([], 101), RangeError);
  assert.throws(() => totalOf([], 2.5), RangeError);
});

import { draw } from "../src/domain/draw.mjs";
import assert from "node:assert/strict";
import test from "node:test";
test("sample a full range and reject impossible requests", () => {
  const input = { min: -1, max: 1, count: 3, unique: true };
  assert.deepEqual(draw(input, () => 0).sort(), [-1, 0, 1]);
  assert.throws(() => draw({ ...input, count: 4 }, Math.random), RangeError);
});

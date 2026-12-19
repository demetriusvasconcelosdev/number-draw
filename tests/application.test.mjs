import test from "node:test";
import assert from "node:assert/strict";
import { drawNumbers } from "../src/application/drawNumbers.mjs";
test("zero is a valid lower bound and the range is inclusive", () => {
  const input = { min: "0", max: "1", count: "2" };
  assert.deepEqual(
    drawNumbers(input, () => 0),
    [0, 0],
  );
  assert.deepEqual(
    drawNumbers({ ...input, unique: "on" }, () => 0),
    [0, 1],
  );
  for (const min of ["", null, undefined, " ", 0.5])
    assert.throws(() => drawNumbers({ ...input, min }), RangeError);
});

import { draw } from "../domain/draw.mjs";
export function drawNumbers(fields, random = Math.random) {
  return draw(
    {
      min: Number(fields.min),
      max: Number(fields.max),
      count: Number(fields.count),
      unique: Boolean(fields.unique),
    },
    random,
  );
}

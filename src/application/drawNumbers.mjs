import { draw } from "../domain/draw.mjs";
export function drawNumbers(fields, random = Math.random) {
  for (const field of [fields.min, fields.max, fields.count]) {
    if (
      typeof field !== "number" &&
      (typeof field !== "string" || field.trim() === "")
    )
      throw new RangeError("Missing integer");
  }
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

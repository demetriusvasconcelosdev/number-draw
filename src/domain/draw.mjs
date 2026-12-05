export function draw({ min, max, count, unique }, random) {
  if (
    ![min, max, count].every(Number.isSafeInteger) ||
    count < 1 ||
    count > 500 ||
    min > max ||
    min < -1000000 ||
    max > 1000000
  )
    throw RangeError("Invalid range");
  const size = max - min + 1;
  if (unique && count > size) throw RangeError("Too few values");
  const swaps = new Map();
  return Array.from({ length: count }, (_, i) => {
    const remaining = unique ? size - i : size;
    const index = Math.floor(random() * remaining);
    const value = swaps.get(index) ?? index;
    if (unique) swaps.set(index, swaps.get(remaining - 1) ?? remaining - 1);
    return min + value;
  });
}

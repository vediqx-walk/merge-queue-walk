/** The total of an order in cents: price times quantity for each line, less a whole-number percentage off. */
export function totalOf(lines, percentOff = 0) {
  if (!Number.isInteger(percentOff) || percentOff < 0 || percentOff > 100) throw new RangeError("percentOff must be a whole number from 0 to 100");
  const sum = lines.reduce((total, line) => total + line.cents * line.quantity, 0);
  return sum - Math.round((sum * percentOff) / 100);
}

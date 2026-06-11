export function randn(): number {

  let u = 0;
  let v = 0;

  while (u === 0) {
    u = Math.random();
  }

  while (v === 0) {
    v = Math.random();
  }

  return Math.sqrt(
    -2 * Math.log(u)
  ) *
  Math.cos(
    2 * Math.PI * v
  );
}

export function noise(
  std: number
): number {

  return randn() * std;
}

export function linspace(
  start: number,
  end: number,
  count: number
): number[] {

  const step =
    (end - start) /
    (count - 1);

  return Array.from(
    { length: count },
    (_, i) =>
      start + i * step
  );
}
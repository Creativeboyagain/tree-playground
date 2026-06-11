export type ClassificationCriterion =
  | "gini"
  | "entropy";

export function gini(labels: number[]): number {
  const counts = new Map<number, number>();

  for (const y of labels) {
    counts.set(y, (counts.get(y) || 0) + 1);
  }

  let impurity = 1;

  const n = labels.length;

  counts.forEach((count) => {
    const p = count / n;
    impurity -= p * p;
  });

  return impurity;
}

export function entropy(labels: number[]): number {
  const counts = new Map<number, number>();

  for (const y of labels) {
    counts.set(y, (counts.get(y) || 0) + 1);
  }

  const n = labels.length;

  let result = 0;

  counts.forEach((count) => {
    const p = count / n;
    result -= p * Math.log2(p);
  });

  return result;
}

export function mse(values: number[]): number {
  const mean =
    values.reduce((a, b) => a + b, 0) /
    values.length;

  let error = 0;

  for (const v of values) {
    const diff = v - mean;
    error += diff * diff;
  }

  return error / values.length;
}
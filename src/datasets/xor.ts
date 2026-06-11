import { Dataset } from "./types";

export function makeXor(
  nSamples = 600
): Dataset {

  const X: number[][] = [];
  const y: number[] = [];

  for (
    let i = 0;
    i < nSamples;
    i++
  ) {

    const x =
      Math.random() * 2 - 1;

    const yv =
      Math.random() * 2 - 1;

    X.push([x, yv]);

    const label =
      (x > 0) !==
      (yv > 0)
        ? 1
        : 0;

    y.push(label);
  }

  return {
    X,
    y,
    name: "XOR",
    type:
      "classification"
  };
}
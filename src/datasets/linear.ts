import { Dataset } from "./types";
import { noise } from "./utils";

export function makeLinear(
  nSamples = 300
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

    X.push([x]);

    y.push(
      2 * x +
      1 +
      noise(0.15)
    );
  }

  return {
    X,
    y,
    name: "Linear",
    type:
      "regression"
  };
}
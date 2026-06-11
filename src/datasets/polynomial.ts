import { Dataset } from "./types";
import { noise } from "./utils";

export function makePolynomial(
  nSamples = 500
): Dataset {

  const X: number[][] = [];
  const y: number[] = [];

  for (
    let i = 0;
    i < nSamples;
    i++
  ) {

    const x =
      Math.random() * 4 - 2;

    X.push([x]);

    y.push(
      x * x * x -
      0.5 * x * x +
      noise(0.5)
    );
  }

  return {
    X,
    y,
    name: "Polynomial",
    type:
      "regression"
  };
}
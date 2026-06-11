import { Dataset } from "./types";
import { noise } from "./utils";

export function makePiecewise(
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
      Math.random() * 10;

    X.push([x]);

    let value = 0;

    if (x < 3) {
      value = 1;
    }
    else if (x < 6) {
      value = 4;
    }
    else {
      value = 2;
    }

    y.push(
      value +
      noise(0.25)
    );
  }

  return {
    X,
    y,
    name: "Piecewise",
    type:
      "regression"
  };
}
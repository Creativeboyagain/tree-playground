import { Dataset } from "./types";
import { noise } from "./utils";

export function makeSine(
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
      Math.random() *
      Math.PI * 2;

    X.push([x]);

    y.push(
      Math.sin(x) +
      noise(0.1)
    );
  }

  return {
    X,
    y,
    name: "Sine",
    type:
      "regression"
  };
}
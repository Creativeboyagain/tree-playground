import { Dataset } from "./types";
import { noise } from "./utils";

export function makeCircles(
  nSamples = 500,
  noiseStd = 0.05
): Dataset {

  const X: number[][] = [];
  const y: number[] = [];

  const half =
    Math.floor(
      nSamples / 2
    );

  for (
    let i = 0;
    i < half;
    i++
  ) {

    const angle =
      Math.random() *
      Math.PI * 2;

    X.push([
      Math.cos(angle) +
        noise(noiseStd),

      Math.sin(angle) +
        noise(noiseStd)
    ]);

    y.push(0);
  }

  for (
    let i = 0;
    i < half;
    i++
  ) {

    const angle =
      Math.random() *
      Math.PI * 2;

    X.push([
      0.5 *
        Math.cos(angle) +
        noise(noiseStd),

      0.5 *
        Math.sin(angle) +
        noise(noiseStd)
    ]);

    y.push(1);
  }

  return {
    X,
    y,
    name: "Circles",
    type:
      "classification"
  };
}
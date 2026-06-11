import { Dataset } from "./types";
import { noise } from "./utils";

export function makeMoons(
  nSamples = 500,
  noiseStd = 0.08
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

    const t =
      Math.random() *
      Math.PI;

    X.push([
      Math.cos(t) +
        noise(noiseStd),

      Math.sin(t) +
        noise(noiseStd)
    ]);

    y.push(0);
  }

  for (
    let i = 0;
    i < half;
    i++
  ) {

    const t =
      Math.random() *
      Math.PI;

    X.push([
      1 -
        Math.cos(t) +
        noise(noiseStd),

      -Math.sin(t) +
        0.5 +
        noise(noiseStd)
    ]);

    y.push(1);
  }

  return {
    X,
    y,
    name: "Moons",
    type:
      "classification"
  };
}
import { Dataset } from "./types";
import { noise } from "./utils";

export function makeSpiral(
  nSamples = 600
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
      i / half *
      4 * Math.PI;

    const r =
      t / (4 * Math.PI);

    X.push([
      r * Math.cos(t) +
        noise(0.03),

      r * Math.sin(t) +
        noise(0.03)
    ]);

    y.push(0);
  }

  for (
    let i = 0;
    i < half;
    i++
  ) {

    const t =
      i / half *
      4 * Math.PI;

    const r =
      t / (4 * Math.PI);

    X.push([
      r *
        Math.cos(
          t + Math.PI
        ) +
        noise(0.03),

      r *
        Math.sin(
          t + Math.PI
        ) +
        noise(0.03)
    ]);

    y.push(1);
  }

  return {
    X,
    y,
    name: "Spiral",
    type:
      "classification"
  };
}
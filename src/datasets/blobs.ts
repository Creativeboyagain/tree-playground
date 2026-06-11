import { Dataset } from "./types";
import { noise } from "./utils";

export function makeBlobs(
  nSamples = 600
): Dataset {

  const centers = [
    [-1, -1],
    [1, 1],
    [-1, 1]
  ];

  const X: number[][] = [];
  const y: number[] = [];

  const perClass =
    Math.floor(
      nSamples /
      centers.length
    );

  centers.forEach(
    (center, cls) => {

      for (
        let i = 0;
        i < perClass;
        i++
      ) {

        X.push([
          center[0] +
            noise(0.25),

          center[1] +
            noise(0.25)
        ]);

        y.push(cls);
      }
    }
  );

  return {
    X,
    y,
    name: "Blobs",
    type:
      "classification"
  };
}
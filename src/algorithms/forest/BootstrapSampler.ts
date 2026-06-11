export interface BootstrapResult {

  X: number[][];

  y: number[];

  sampledIndices: number[];

  oobIndices: number[];
}

export class BootstrapSampler {

  static sample(
    X: number[][],
    y: number[]
  ): BootstrapResult {

    const sampledX: number[][] = [];

    const sampledY: number[] = [];

    const sampledIndices: number[] = [];

    const n = X.length;

    for (
      let i = 0;
      i < n;
      i++
    ) {

      const idx =
        Math.floor(
          Math.random() * n
        );

      sampledX.push(
        X[idx]
      );

      sampledY.push(
        y[idx]
      );

      sampledIndices.push(
        idx
      );
    }

    const selected =
      new Set(
        sampledIndices
      );

    const oobIndices:
      number[] = [];

    for (
      let i = 0;
      i < n;
      i++
    ) {

      if (
        !selected.has(i)
      ) {

        oobIndices.push(
          i
        );
      }
    }

    return {

      X: sampledX,

      y: sampledY,

      sampledIndices,

      oobIndices
    };
  }
}
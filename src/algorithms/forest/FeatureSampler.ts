export class FeatureSampler {

  static sampleFeatures(
    totalFeatures: number,
    maxFeatures: number | "sqrt" | "log2"
  ): number[] {

    let k: number;

    if (maxFeatures === "sqrt") {

      k = Math.max(
        1,
        Math.floor(
          Math.sqrt(totalFeatures)
        )
      );

    } else if (maxFeatures === "log2") {

      k = Math.max(
        1,
        Math.floor(
          Math.log2(totalFeatures)
        )
      );

    } else {

      k = Math.min(
        totalFeatures,
        maxFeatures
      );
    }

    const indices =
      Array.from(
        { length: totalFeatures },
        (_, i) => i
      );

    for (
      let i = indices.length - 1;
      i > 0;
      i--
    ) {

      const j =
        Math.floor(
          Math.random() *
          (i + 1)
        );

      [indices[i], indices[j]] =
        [indices[j], indices[i]];
    }

    return indices.slice(0, k);
  }

  static projectMatrix(
    X: number[][],
    features: number[]
  ): number[][] {

    return X.map(row =>
      features.map(
        f => row[f]
      )
    );
  }

  static projectRow(
    row: number[],
    features: number[]
  ): number[] {

    return features.map(
      f => row[f]
    );
  }
}
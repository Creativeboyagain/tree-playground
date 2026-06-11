import {
  DecisionTreeRegressor
} from "../tree/DecisionTreeRegressor";

import {
  BootstrapSampler
} from "./BootstrapSampler";

import {
  FeatureSampler
} from "./FeatureSampler";

export interface RandomForestRegressorOptions {

  nEstimators: number;

  maxDepth: number;

  maxLeafNodes: number;

  minSamplesSplit: number;

  ccpAlpha: number;

  bootstrap: boolean;

  maxFeatures:
    | number
    | "sqrt"
    | "log2";
}

interface ForestTree {

  tree: DecisionTreeRegressor;

  features: number[];

  sampledIndices: number[];

  oobIndices: number[];
}

export class RandomForestRegressor {

  private trees: ForestTree[] = [];

  constructor(
    private options:
      RandomForestRegressorOptions
  ) {}

  fit(
    X: number[][],
    y: number[]
  ) {

    this.trees = [];

    const featureCount =
      X[0].length;

    for (
      let i = 0;
      i < this.options.nEstimators;
      i++
    ) {

      const sampled =
        this.options.bootstrap
          ? BootstrapSampler.sample(
              X,
              y
            )
          : {

              X,

              y,

              sampledIndices:
              X.map(
                (_, i) => i
                ),

              oobIndices: []
            };

      const features =
        FeatureSampler.sampleFeatures(
          featureCount,
          this.options.maxFeatures
        );

      const projectedX =
        FeatureSampler.projectMatrix(
          sampled.X,
          features
        );

      const tree =
        new DecisionTreeRegressor({
          maxDepth:
            this.options.maxDepth,

          maxLeafNodes:
            this.options.maxLeafNodes,

          minSamplesSplit:
            this.options.minSamplesSplit,

          ccpAlpha:
            this.options.ccpAlpha
        });

      tree.fit(
        projectedX,
        sampled.y
      );

      this.trees.push({

        tree,

        features,

        sampledIndices:
          sampled.sampledIndices,

        oobIndices:
          sampled.oobIndices
      });
    }
  }

  predict(
    X: number[][]
  ): number[] {

    return X.map(row => {

      let sum = 0;

      for (
        const forestTree
        of this.trees
      ) {

        const projected =
          FeatureSampler.projectRow(
            row,
            forestTree.features
          );

        sum +=
          forestTree.tree.predict([
            projected
          ])[0];
      }

      return (
        sum /
        this.trees.length
      );
    });
  }

  getTrees() {
    return this.trees;
  }
}
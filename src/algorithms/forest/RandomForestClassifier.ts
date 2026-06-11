import {
  DecisionTreeClassifier
} from "../tree/DecisionTreeClassifier";

import {
  BootstrapSampler
} from "./BootstrapSampler";

import {
  FeatureSampler
} from "./FeatureSampler";

export interface RandomForestClassifierOptions {

  nEstimators: number;

  maxDepth: number;

  maxLeafNodes: number;

  minSamplesSplit: number;

  ccpAlpha: number;

  criterion:
    | "gini"
    | "entropy";

  bootstrap: boolean;

  maxFeatures:
    | number
    | "sqrt"
    | "log2";
}

interface ForestTree {

  tree: DecisionTreeClassifier;

  features: number[];

  sampledIndices: number[];

  oobIndices: number[];
}

export class RandomForestClassifier {

  private trees: ForestTree[] = [];

  constructor(
    private options:
      RandomForestClassifierOptions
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
        new DecisionTreeClassifier({
          maxDepth:
            this.options.maxDepth,

          maxLeafNodes:
            this.options.maxLeafNodes,

          minSamplesSplit:
            this.options.minSamplesSplit,

          ccpAlpha:
            this.options.ccpAlpha,

          criterion:
            this.options.criterion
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

      const votes =
        new Map<number, number>();

      for (
        const forestTree
        of this.trees
      ) {

        const projected =
          FeatureSampler.projectRow(
            row,
            forestTree.features
          );

        const pred =
          forestTree.tree.predict([
            projected
          ])[0];

        votes.set(
          pred,
          (votes.get(pred) || 0) + 1
        );
      }

      let bestLabel = 0;
      let bestVotes = -1;

      votes.forEach(
        (count, label) => {

          if (
            count > bestVotes
          ) {

            bestVotes = count;
            bestLabel = label;
          }

        }
      );

      return bestLabel;
    });
  }

  predictProba(
    X: number[][]
  ): number[][] {

    const classes =
      this.getClasses();

    return X.map(row => {

      const counts =
        new Array(
          classes.length
        ).fill(0);

      for (
        const forestTree
        of this.trees
      ) {

        const projected =
          FeatureSampler.projectRow(
            row,
            forestTree.features
          );

        const pred =
          forestTree.tree.predict([
            projected
          ])[0];

        const idx =
          classes.indexOf(pred);

        if (idx >= 0) {
          counts[idx]++;
        }
      }

      return counts.map(
        c => c /
          this.trees.length
      );
    });
  }

  getTrees() {
    return this.trees;
  }

  private getClasses(): number[] {

    const set =
      new Set<number>();

    for (
      const forestTree
      of this.trees
    ) {

      const root =
        forestTree.tree.getRoot();

      if (root) {
        this.collectClasses(
          root,
          set
        );
      }
    }

    return [...set].sort(
      (a, b) => a - b
    );
  }

  private collectClasses(
    node: any,
    classes: Set<number>
  ) {

    if (
      node.isLeaf
    ) {

      classes.add(
        node.prediction
      );

      return;
    }

    if (node.left) {
      this.collectClasses(
        node.left,
        classes
      );
    }

    if (node.right) {
      this.collectClasses(
        node.right,
        classes
      );
    }
  }
}
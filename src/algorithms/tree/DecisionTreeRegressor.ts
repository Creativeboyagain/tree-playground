import { TreeNode } from "./TreeNode";
import { mse } from "./Criteria";
import { SplitFinder } from "./SplitFinder";

export interface RegressorOptions {

  maxDepth: number;

  maxLeafNodes: number;

  minSamplesSplit: number;

  ccpAlpha: number;
}

export class DecisionTreeRegressor {

  private root?: TreeNode;

  private nodeCounter = 0;

  constructor(
    private options: RegressorOptions
  ) {}

  fit(
    X: number[][],
    y: number[]
  ) {

    this.nodeCounter = 0;

    this.root =
      this.build(
        X,
        y,
        0
      );

    if (
      this.options.ccpAlpha > 0
    ) {
      this.prune(
        this.root
      );
    }
  }
  public getRoot() {
  return this.root;
  }

  private build(
    X: number[][],
    y: number[],
    depth: number
  ): TreeNode {

    const prediction =
      y.reduce(
        (a, b) => a + b,
        0
      ) / y.length;

    const node: TreeNode = {
      id: this.nodeCounter++,
      depth,
      samples: y.length,
      prediction,
      impurity: mse(y),
      isLeaf: true
    };

    if (
      depth >= this.options.maxDepth ||
      y.length <
        this.options.minSamplesSplit
    ) {
      return node;
    }

    const split =
      SplitFinder.bestRegressionSplit(
        X,
        y
      );

    if (
      !split ||
      split.gain <= 0
    ) {
      return node;
    }

    node.isLeaf = false;

    node.featureIndex =
      split.featureIndex;

    node.threshold =
      split.threshold;

    node.gain =
      split.gain;

    node.left =
      this.build(
        split.leftIndices.map(i => X[i]),
        split.leftIndices.map(i => y[i]),
        depth + 1
      );

    node.right =
      this.build(
        split.rightIndices.map(i => X[i]),
        split.rightIndices.map(i => y[i]),
        depth + 1
      );

    return node;
  }

  predict(
    X: number[][]
  ): number[] {

    if (!this.root) {
      throw new Error(
        "Tree not fitted"
      );
    }

    return X.map(
      row => this.walk(
        row,
        this.root!
      )
    );
  }

  private walk(
    row: number[],
    node: TreeNode
  ): number {

    if (
      node.isLeaf
    ) {
      return node.prediction;
    }

    if (
      row[node.featureIndex!] <=
      node.threshold!
    ) {
      return this.walk(
        row,
        node.left!
      );
    }

    return this.walk(
      row,
      node.right!
    );
  }

  private prune(
    node: TreeNode
  ): void {

    if (
      node.isLeaf ||
      !node.left ||
      !node.right
    ) {
      return;
    }

    this.prune(node.left);
    this.prune(node.right);

    if (
      (node.gain || 0) <
      this.options.ccpAlpha
    ) {

      node.left = undefined;
      node.right = undefined;

      node.isLeaf = true;
    }
  }
}
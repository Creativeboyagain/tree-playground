import { TreeNode } from "./TreeNode";
import {
  gini,
  entropy,
  ClassificationCriterion
} from "./Criteria";
import { SplitFinder } from "./SplitFinder";

export interface ClassifierOptions {

  maxDepth: number;

  maxLeafNodes: number;

  minSamplesSplit: number;

  criterion: ClassificationCriterion;

  ccpAlpha: number;
}

export class DecisionTreeClassifier {

  private root?: TreeNode;

  private nodeCounter = 0;

  constructor(
    private options: ClassifierOptions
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

  private build(
    X: number[][],
    y: number[],
    depth: number
  ): TreeNode {

    const prediction =
      this.majority(y);

    const impurity =
      this.options.criterion === "gini"
        ? gini(y)
        : entropy(y);

    const node: TreeNode = {
      id: this.nodeCounter++,
      depth,
      prediction,
      samples: y.length,
      impurity,
      isLeaf: true
    };

    if (
      depth >= this.options.maxDepth ||
      y.length < this.options.minSamplesSplit ||
      impurity === 0
    ) {
      return node;
    }

    const split =
      SplitFinder.bestClassificationSplit(
        X,
        y,
        this.options.criterion
      );

    if (!split) {
      return node;
    }

    const leftX =
      split.leftIndices.map(i => X[i]);

    const rightX =
      split.rightIndices.map(i => X[i]);

    const leftY =
      split.leftIndices.map(i => y[i]);

    const rightY =
      split.rightIndices.map(i => y[i]);

    node.isLeaf = false;

    node.featureIndex =
      split.featureIndex;

    node.threshold =
      split.threshold;

    node.gain =
      split.gain;

    node.left =
      this.build(
        leftX,
        leftY,
        depth + 1
      );

    node.right =
      this.build(
        rightX,
        rightY,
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
      row => this.predictRow(
        row,
        this.root!
      )
    );
  }

  private predictRow(
    row: number[],
    node: TreeNode
  ): number {

    if (node.isLeaf) {
      return node.prediction;
    }

    if (
      row[node.featureIndex!] <=
      node.threshold!
    ) {
      return this.predictRow(
        row,
        node.left!
      );
    }

    return this.predictRow(
      row,
      node.right!
    );
  }

  private majority(
    labels: number[]
  ): number {

    const counts =
      new Map<number, number>();

    for (const y of labels) {
      counts.set(
        y,
        (counts.get(y) || 0) + 1
      );
    }

    let best = labels[0];
    let bestCount = 0;

    counts.forEach((count, label) => {

      if (count > bestCount) {
        bestCount = count;
        best = label;
      }

    });

    return best;
  }
  
  public getRoot() {
  return this.root;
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

    const gain =
      node.gain || 0;

    if (
      gain <
      this.options.ccpAlpha
    ) {

      node.left = undefined;
      node.right = undefined;

      node.isLeaf = true;
    }
  }
}
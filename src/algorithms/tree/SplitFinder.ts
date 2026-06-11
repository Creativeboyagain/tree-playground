import {
  gini,
  entropy,
  mse,
  ClassificationCriterion
} from "./Criteria";

export interface SplitResult {
  featureIndex: number;
  threshold: number;

  gain: number;

  leftIndices: number[];
  rightIndices: number[];
}

export class SplitFinder {

  static bestClassificationSplit(
    X: number[][],
    y: number[],
    criterion: ClassificationCriterion
  ): SplitResult | null {

    const impurity =
      criterion === "gini"
        ? gini(y)
        : entropy(y);

    let best: SplitResult | null = null;

    const featureCount = X[0].length;

    for (let feature = 0; feature < featureCount; feature++) {

      const values = X.map(r => r[feature]);

      const unique = [...new Set(values)]
        .sort((a, b) => a - b);

      for (let i = 1; i < unique.length; i++) {

        const threshold =
          (unique[i - 1] + unique[i]) / 2;

        const leftIdx: number[] = [];
        const rightIdx: number[] = [];

        values.forEach((v, idx) => {
          if (v <= threshold) {
            leftIdx.push(idx);
          } else {
            rightIdx.push(idx);
          }
        });

        if (
          leftIdx.length === 0 ||
          rightIdx.length === 0
        ) {
          continue;
        }

        const leftY =
          leftIdx.map(i => y[i]);

        const rightY =
          rightIdx.map(i => y[i]);

        const leftImp =
          criterion === "gini"
            ? gini(leftY)
            : entropy(leftY);

        const rightImp =
          criterion === "gini"
            ? gini(rightY)
            : entropy(rightY);

        const weighted =
          (leftY.length / y.length) * leftImp +
          (rightY.length / y.length) * rightImp;

        const gain = impurity - weighted;

        if (
          !best ||
          gain > best.gain
        ) {
          best = {
            featureIndex: feature,
            threshold,
            gain,
            leftIndices: leftIdx,
            rightIndices: rightIdx
          };
        }
      }
    }

    return best;
  }

  static bestRegressionSplit(
    X: number[][],
    y: number[]
  ): SplitResult | null {

    const parentError = mse(y);

    let best: SplitResult | null = null;

    const featureCount = X[0].length;

    for (let feature = 0; feature < featureCount; feature++) {

      const values =
        X.map(r => r[feature]);

      const unique =
        [...new Set(values)]
          .sort((a, b) => a - b);

      for (let i = 1; i < unique.length; i++) {

        const threshold =
          (unique[i - 1] + unique[i]) / 2;

        const leftIdx: number[] = [];
        const rightIdx: number[] = [];

        values.forEach((v, idx) => {

          if (v <= threshold) {
            leftIdx.push(idx);
          } else {
            rightIdx.push(idx);
          }

        });

        if (
          leftIdx.length === 0 ||
          rightIdx.length === 0
        ) {
          continue;
        }

        const leftY =
          leftIdx.map(i => y[i]);

        const rightY =
          rightIdx.map(i => y[i]);

        const weighted =
          (leftY.length / y.length) *
            mse(leftY) +
          (rightY.length / y.length) *
            mse(rightY);

        const gain =
          parentError - weighted;

        if (
          !best ||
          gain > best.gain
        ) {
          best = {
            featureIndex: feature,
            threshold,
            gain,
            leftIndices: leftIdx,
            rightIndices: rightIdx
          };
        }
      }
    }

    return best;
  }
}
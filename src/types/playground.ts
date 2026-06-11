export type ModelType =
  | "decision-tree-classifier"
  | "decision-tree-regressor"
  | "random-forest-classifier"
  | "random-forest-regressor";

export interface PlaygroundState {

  modelType: ModelType;

  dataset: string;

  maxDepth: number;

  maxLeafNodes: number;

  minSamplesSplit: number;

  ccpAlpha: number;

  nEstimators: number;

  maxFeatures:
    | number
    | "sqrt"
    | "log2";

  bootstrap: boolean;
}
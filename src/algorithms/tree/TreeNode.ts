export interface TreeNode {
  id: number;

  depth: number;

  samples: number;

  prediction: number;

  impurity: number;

  featureIndex?: number;

  threshold?: number;

  gain?: number;

  left?: TreeNode;

  right?: TreeNode;

  isLeaf: boolean;
}
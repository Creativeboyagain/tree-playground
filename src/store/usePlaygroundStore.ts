import { create } from "zustand";

import {
  ModelType
} from "../types/playground";

interface Store {

  modelType: ModelType;
  
  selectedTreeIndex: number;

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
  
  setModelType: (
    value: string
  ) => void;
  
  setSelectedTreeIndex:
    (index: number) => void;

  setDataset: (
    value: string
  ) => void;

  setMaxDepth: (
    value: number
  ) => void;

  setMaxLeafNodes: (
    value: number
  ) => void;

  setMinSamplesSplit: (
    value: number
  ) => void;

  setCcpAlpha: (
    value: number
  ) => void;

  setNEstimators: (
    value: number
  ) => void;

  setMaxFeatures: (
    value:
      | number
      | "sqrt"
      | "log2"
  ) => void;

  setBootstrap: (
    value: boolean
  ) => void;
}

export const usePlaygroundStore =
  create<Store>((set) => ({

    modelType:
      "decision-tree-classifier",

    dataset: "moons",
	
	selectedTreeIndex: 0,

    maxDepth: 5,

    maxLeafNodes: 20,

    minSamplesSplit: 2,

    ccpAlpha: 0,

    nEstimators: 50,

    maxFeatures: "sqrt",

    bootstrap: true,

    setModelType: value =>
      set({
        modelType: value as ModelType
      }),
	  
	setSelectedTreeIndex:
      index =>

      set({

        selectedTreeIndex:
          index

      }),

    setDataset:
      (dataset) =>
        set({ dataset }),

    setMaxDepth:
      (maxDepth) =>
        set({ maxDepth }),

    setMaxLeafNodes:
      (maxLeafNodes) =>
        set({ maxLeafNodes }),

    setMinSamplesSplit:
      (minSamplesSplit) =>
        set({ minSamplesSplit }),

    setCcpAlpha:
      (ccpAlpha) =>
        set({ ccpAlpha }),

    setNEstimators:
      (nEstimators) =>
        set({ nEstimators }),

    setMaxFeatures:
      (maxFeatures) =>
        set({ maxFeatures }),

    setBootstrap:
      (bootstrap) =>
        set({ bootstrap })
  }));
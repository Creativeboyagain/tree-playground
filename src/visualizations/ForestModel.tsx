import { useMemo }
from "react";

import ForestView
from "./ForestView";

import {
  usePlaygroundStore
}
from "../store/usePlaygroundStore";

import {
  classificationDatasets
}
from "../datasets";

import {
  RandomForestClassifier
}
from "../algorithms/forest/RandomForestClassifier";

import {
  regressionDatasets
} from "../datasets";

import {
  RandomForestRegressor
} from "../algorithms/forest/RandomForestRegressor";

export default function ForestModel() {

  const {
	  
	modelType,

    dataset,

    nEstimators,

    maxDepth,

    maxLeafNodes,

    minSamplesSplit,

    ccpAlpha,

    bootstrap,

    maxFeatures

  } =
    usePlaygroundStore();

  const trees =
    useMemo(() => {

      const isRegression =
        modelType.includes(
          "regressor"
        );

      const ds =
        isRegression
          ? regressionDatasets[
              dataset as keyof typeof regressionDatasets
            ]?.()
          : classificationDatasets[
              dataset as keyof typeof classificationDatasets
            ]?.();

      if (!ds) {
        return [];
      }

      const forest =
        isRegression

          ? new RandomForestRegressor({

              nEstimators,

              maxDepth,

              maxLeafNodes,

              minSamplesSplit,

              ccpAlpha,

              bootstrap,

              maxFeatures
            })

          : new RandomForestClassifier({

              nEstimators,

              maxDepth,

              maxLeafNodes,

              minSamplesSplit,

              ccpAlpha,

              criterion:
                "gini",

              bootstrap,

              maxFeatures
            });

      forest.fit(
        ds.X,
        ds.y
      );

      return forest
        .getTrees()
        .map(
          (
            forestTree: any
          ) => ({

            root:
              forestTree.tree.getRoot(),

            features:
              forestTree.features,

            sampledIndices:
              forestTree.sampledIndices,

            oobIndices:
              forestTree.oobIndices

          })
        );

    }, [
	
	  modelType,

      dataset,

      nEstimators,

      maxDepth,

      maxLeafNodes,

      minSamplesSplit,

      ccpAlpha,

      bootstrap,

      maxFeatures
    ]);

  return (

    <ForestView
      trees={trees}
    />

  );
}
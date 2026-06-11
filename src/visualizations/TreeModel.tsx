import { useMemo } from "react";

import TreeView from "./TreeView";

import { usePlaygroundStore }
from "../store/usePlaygroundStore";

import {
  classificationDatasets
} from "../datasets";

import {
  DecisionTreeClassifier
} from "../algorithms/tree/DecisionTreeClassifier";

import {
  regressionDatasets
} from "../datasets";

import {
  DecisionTreeRegressor
} from "../algorithms/tree/DecisionTreeRegressor";

import {
  RandomForestClassifier
}
from "../algorithms/forest/RandomForestClassifier";

import {
  RandomForestRegressor
}
from "../algorithms/forest/RandomForestRegressor";

export default function TreeModel() {

  const {

    modelType,
	
	selectedTreeIndex,

    dataset,

    maxDepth,

    maxLeafNodes,

    minSamplesSplit,

    ccpAlpha,
	
	nEstimators,
	
	bootstrap,
	
	maxFeatures

  } =
    usePlaygroundStore();

  const root =
    useMemo(() => {

      const isRegression =
        modelType.includes(
          "regressor"
        );
		
		const isForest =
          modelType.includes(
            "forest"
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
        return null;
      }
	  
	  if (isForest) {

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

        const trees =
          forest.getTrees();

        return (
          trees[
            selectedTreeIndex
          ]?.tree?.getRoot()
          ?? null
        );
      }

      if (isRegression) {

        const tree =
          new DecisionTreeRegressor({

            maxDepth,

            maxLeafNodes,

            minSamplesSplit,

            ccpAlpha
          });

        tree.fit(
          ds.X,
          ds.y
        );

        return tree.getRoot();
      }

      const tree =
        new DecisionTreeClassifier({

          maxDepth,

          maxLeafNodes,

          minSamplesSplit,

          ccpAlpha,

          criterion:
            "gini"
        });

      tree.fit(
        ds.X,
        ds.y
      );

      return tree.getRoot();

    }, [

      modelType,

      dataset,

      maxDepth,

      maxLeafNodes,

      minSamplesSplit,

      ccpAlpha,
	  
	  nEstimators,
	  
	  bootstrap,
	  
	  maxFeatures,
	  
	  selectedTreeIndex

    ]);

  return (
    <TreeView
  root={root ?? null}
/>
  );
}
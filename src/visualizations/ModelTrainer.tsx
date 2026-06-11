import { useMemo } from "react";

import { usePlaygroundStore } from "../store/usePlaygroundStore";

import DecisionBoundary from "./DecisionBoundary";

import {
  classificationDatasets,
  regressionDatasets
} from "../datasets";

import {
  DecisionTreeClassifier
} from "../algorithms/tree/DecisionTreeClassifier";

import {
  DecisionTreeRegressor
} from "../algorithms/tree/DecisionTreeRegressor";

import {
  RandomForestClassifier
} from "../algorithms/forest/RandomForestClassifier";

import {
  RandomForestRegressor
} from "../algorithms/forest/RandomForestRegressor";

export default function ModelTrainer() {

  const {

    modelType,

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

  const trained =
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
        return null;
      }

      const { X, y } = ds;

      if (
        modelType ===
        "decision-tree-classifier"
      ) {

        const model =
          new DecisionTreeClassifier({

            maxDepth,

            maxLeafNodes,

            minSamplesSplit,

            ccpAlpha,

            criterion:
              "gini"
          });

        model.fit(X, y);

        return {
          X,
          y,
          predict:
            (
              samples:
              number[][]
            ) =>
              model.predict(
                samples
              )
        };
      }

      if (
        modelType ===
        "decision-tree-regressor"
      ) {

        const model =
          new DecisionTreeRegressor({

            maxDepth,

            maxLeafNodes,

            minSamplesSplit,

            ccpAlpha
          });

        model.fit(X, y);

        return {
          X,
          y,
          predict:
            (
              samples:
              number[][]
            ) =>
              model.predict(
                samples
              )
        };
      }

      if (
        modelType ===
        "random-forest-classifier"
      ) {

        const model =
          new RandomForestClassifier({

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

        model.fit(X, y);

        return {
          X,
          y,
          predict:
            (
              samples:
              number[][]
            ) =>
              model.predict(
                samples
              )
        };
      }

      const model =
        new RandomForestRegressor({

          nEstimators,

          maxDepth,

          maxLeafNodes,

          minSamplesSplit,

          ccpAlpha,

          bootstrap,

          maxFeatures
        });

      model.fit(X, y);

      return {
        X,
        y,
        predict:
          (
            samples:
            number[][]
          ) =>
            model.predict(
              samples
            )
      };

    }, [

      modelType,
      dataset,

      maxDepth,
      maxLeafNodes,
      minSamplesSplit,
      ccpAlpha,

      nEstimators,

      bootstrap,
      maxFeatures
    ]);

  if (!trained) {

    return (
      <div>
        Dataset error
      </div>
    );
  }

  return (

    <DecisionBoundary

      X={trained.X}

      y={trained.y}

      predict={
        trained.predict
      }

    />

  );
}
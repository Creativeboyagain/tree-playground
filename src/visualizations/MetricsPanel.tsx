import { useMemo } from "react";

import { usePlaygroundStore } from "../store/usePlaygroundStore";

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

import {
  accuracy,
  precision,
  recall,
  f1
} from "../metrics/classification";

import {
  mse,
  rmse,
  mae,
  r2
} from "../metrics/regression";

export default function MetricsPanel() {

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

  const metrics =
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

      let predictions:
        number[] = [];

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

        predictions =
          model.predict(X);
      }

      else if (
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

        predictions =
          model.predict(X);
      }

      else if (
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

            bootstrap,

            maxFeatures,

            criterion:
              "gini"
          });

        model.fit(X, y);

        predictions =
          model.predict(X);
      }

      else {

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

        predictions =
          model.predict(X);
      }

      if (
        isRegression
      ) {

        return {

          type:
            "regression",

          mse:
            mse(
              y,
              predictions
            ),

          rmse:
            rmse(
              y,
              predictions
            ),

          mae:
            mae(
              y,
              predictions
            ),

          r2:
            r2(
              y,
              predictions
            )
        };
      }

      return {

        type:
          "classification",

        accuracy:
          accuracy(
            y,
            predictions
          ),

        precision:
          precision(
            y,
            predictions
          ),

        recall:
          recall(
            y,
            predictions
          ),

        f1:
          f1(
            y,
            predictions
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

  if (!metrics) {

    return (
      <div>
        No metrics
      </div>
    );
  }

  if (
    metrics.type ===
    "classification"
  ) {

    return (

      <div
        style={{
          display: "flex",
          flexDirection:
            "column",
          gap: 8,
          padding: 12
        }}
      >

        <h3>
          Classification
        </h3>

        <div>
          Accuracy:
          {" "}
          {(metrics.accuracy ?? 0).toFixed(4)}
        </div>

        <div>
          Precision:
          {" "}
          {(metrics.precision ?? 0).toFixed(4)}
        </div>

        <div>
          Recall:
          {" "}
          {(metrics.recall ?? 0).toFixed(4)}
        </div>

        <div>
          F1:
          {" "}
          {(metrics.f1 ?? 0).toFixed(4)}
        </div>

      </div>

    );
  }

  return (

    <div
      style={{
        display: "flex",
        flexDirection:
          "column",
        gap: 8,
        padding: 12
      }}
    >

      <h3>
        Regression
      </h3>

      <div>
        MSE:
        {" "}
        {(metrics.mse ?? 0).toFixed(4)}
      </div>

      <div>
        RMSE:
        {" "}
        {(metrics.rmse ?? 0).toFixed(4)}
      </div>

      <div>
        MAE:
        {" "}
		{(metrics.mae ?? 0).toFixed(4)}
      </div>

      <div>
        R²:
        {" "}
        {(metrics.r2 ?? 0).toFixed(4)}
      </div>

    </div>

  );
}
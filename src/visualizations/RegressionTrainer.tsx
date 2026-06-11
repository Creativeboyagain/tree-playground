import {
  useMemo
} from "react";

import {
  usePlaygroundStore
} from "../store/usePlaygroundStore";

import {
  regressionDatasets
} from "../datasets";

import RegressionPlot
from "./RegressionPlot";

import {
  DecisionTreeRegressor
} from "../algorithms/tree/DecisionTreeRegressor";

import {
  RandomForestRegressor
} from "../algorithms/forest/RandomForestRegressor";

export default function RegressionTrainer() {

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

      const generator =
        regressionDatasets[
          dataset as keyof typeof regressionDatasets
        ];

      if (
        !generator
      ) {

        return null;
      }

      const ds =
        generator();

      const {
        X,
        y
      } = ds;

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

        model.fit(
          X,
          y
        );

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

      model.fit(
        X,
        y
      );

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

  if (
    !trained
  ) {

    return (
      <div>
        Select a regression dataset
      </div>
    );
  }

  return (

    <RegressionPlot

      X={trained.X}

      y={trained.y}

      predict={
        trained.predict
      }

    />

  );
}
import {
  usePlaygroundStore
} from "../store/usePlaygroundStore";

import ModelTrainer
from "./ModelTrainer";

import RegressionTrainer
from "./RegressionTrainer";

export default function VisualizationRouter() {

  const {
    modelType
  } =
    usePlaygroundStore();

  const isRegression =
    modelType.includes(
      "regressor"
    );

  if (
    isRegression
  ) {

    return (
      <RegressionTrainer />
    );
  }

  return (
    <ModelTrainer />
  );
}
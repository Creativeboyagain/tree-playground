import Slider from "./Slider";
import Select from "./Select";
import { useEffect } from "react";

import {
  usePlaygroundStore
} from "../store/usePlaygroundStore";

import {

  classificationDatasetKeys,

  regressionDatasetKeys

} from "../datasets/config";

export default function Controls() {

  const {

    modelType,
    dataset,

    maxDepth,
    maxLeafNodes,
    minSamplesSplit,
    ccpAlpha,

    nEstimators,

    bootstrap,

    setModelType,
    setDataset,

    setMaxDepth,
    setMaxLeafNodes,
    setMinSamplesSplit,
    setCcpAlpha,

    setNEstimators,
    setBootstrap

  } =
    usePlaygroundStore();
	
	const isRegression =
      modelType.includes(
        "regressor"
      );
  
    const datasetOptions =
      isRegression
        ? regressionDatasetKeys
        : classificationDatasetKeys;
		
	useEffect(() => {

      if (
        isRegression
      ) {

        if (
          !regressionDatasetKeys.includes(
            dataset as any
          )
        ) {

          setDataset(
            "linear"
          );
        }

        return;
      }

      if (
        !classificationDatasetKeys.includes(
          dataset as any
        )
      ) {

        setDataset(
          "moons"
        );
      }

    }, [

      isRegression,

      dataset,

      setDataset
    ]);

  return (

    <div
      style={{
        display: "flex",
        flexDirection:
          "column",
        gap: 16
      }}
    >

      <Select
        label="Algorithm"
        value={modelType}
        onChange={(v) =>
          setModelType(
            v as any
          )
        }
        options={[
          {
            value:
              "decision-tree-classifier",
            label:
              "Decision Tree Classifier"
          },

          {
            value:
              "decision-tree-regressor",
            label:
              "Decision Tree Regressor"
          },

          {
            value:
              "random-forest-classifier",
            label:
              "Random Forest Classifier"
          },

          {
            value:
              "random-forest-regressor",
            label:
              "Random Forest Regressor"
          }
        ]}
      />

      <Select
        label="Dataset"
        value={dataset}
        onChange={setDataset}
        options={
          datasetOptions.map(
            item => ({
              value: item,

              label:
                item.charAt(0)
                  .toUpperCase() +
                item.slice(1)
            })
          )
        }
      />

      <Slider
        label="max_depth"
        value={maxDepth}
        min={1}
        max={20}
        onChange={
          setMaxDepth
        }
      />

      <Slider
        label="max_leaf_nodes"
        value={
          maxLeafNodes
        }
        min={2}
        max={100}
        onChange={
          setMaxLeafNodes
        }
      />

      <Slider
        label="min_samples_split"
        value={
          minSamplesSplit
        }
        min={2}
        max={50}
        onChange={
          setMinSamplesSplit
        }
      />

      <Slider
        label="ccp_alpha"
        value={ccpAlpha}
        min={0}
        max={0.1}
        step={0.001}
        onChange={
          setCcpAlpha
        }
      />

      {(modelType ===
        "random-forest-classifier" ||

        modelType ===
        "random-forest-regressor") && (

        <Slider
          label="n_estimators"
          value={
            nEstimators
          }
          min={1}
          max={200}
          onChange={
            setNEstimators
          }
        />

      )}

      {(
        modelType ===
          "random-forest-classifier" ||

        modelType ===
          "random-forest-regressor"
      ) && (

        <div>

          <label>

            <input
              type="checkbox"
              checked={
                bootstrap
              }
              onChange={(e) =>
                setBootstrap(
                  e.target.checked
                )
              }
            />

            Bootstrap

          </label>

        </div>

      )}

    </div>

  );
}
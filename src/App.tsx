import "./styles/app.css";
import Controls from "./ui/Controls";
import TreeModel from "./visualizations/TreeModel";
import ForestModel from "./visualizations/ForestModel";
import MetricsPanel from "./visualizations/MetricsPanel";
import VisualizationRouter from "./visualizations/VisualizationRouter";
import {
  usePlaygroundStore
} from "./store/usePlaygroundStore";

export default function App() {
	
	const {
      modelType
    } =
      usePlaygroundStore();

  return (

    <div className="app">

      <div className="panel">

        <div className="panel-header">
          Controls
        </div>

        <div className="panel-content">
          <Controls />
        </div>

      </div>

      <div className="panel">

        <div className="panel-header">
          Decision Surface
        </div>

        <div className="panel-content">
          <VisualizationRouter />
        </div>

      </div>

      <div className="panel">

        <div className="panel-header">
          {modelType.includes("forest")
            ? "Selected Forest Tree"
            : "Tree"}
        </div>

        <div className="panel-content">
          <TreeModel />
        </div>

      </div>

      <div
        className="panel"
        style={{
          gridColumn:
            modelType.includes("forest")
              ? "1 / span 2"
              : "1 / span 3"
        }}
      >

        <div className="panel-header">
          Metrics
        </div>

        <div className="panel-content">
          <MetricsPanel />
        </div>

      </div>

      {
        modelType.includes(
          "forest"
        ) && (

          <div className="panel">

            <div className="panel-header">
              Forest
            </div>

            <div className="panel-content">
              <ForestModel />
            </div>

          </div>

        )
      }

    </div>

  );
}
import { useState } from "react";
import { TreeNode } from "../algorithms/tree/TreeNode";

interface Props {
  root: TreeNode | null;
}

interface PositionedNode {

  node: TreeNode;

  x: number;

  y: number;

  parentX?: number;

  parentY?: number;
}

function layoutTree(
  node: TreeNode | undefined,
  depth: number,
  x: number,
  spread: number,
  result: PositionedNode[],
  parentX?: number,
  parentY?: number
) {

  if (!node) {
    return;
  }

  const y =
    depth * 90 + 40;

  result.push({
    node,
    x,
    y,
    parentX,
    parentY
  });

  layoutTree(
    node.left,
    depth + 1,
    x - spread,
    spread / 2,
    result,
    x,
    y
  );

  layoutTree(
    node.right,
    depth + 1,
    x + spread,
    spread / 2,
    result,
    x,
    y
  );
}

export default function TreeView({

  root

}: Props) {
	
	const [zoom, setZoom] =
      useState(1);

    const [offset, setOffset] =
      useState({
        x: 0,
        y: 0
      });

    const [dragging, setDragging] =
      useState(false);

    const [lastMouse, setLastMouse] =
      useState({
        x: 0,
        y: 0
      });
	  
	  const handleWheel = (
        e: React.WheelEvent
      ) => {

        e.preventDefault();

        setZoom(prev => {

          const next =
            prev +
            (e.deltaY > 0
              ? -0.1
              : 0.1);

          return Math.max(
            0.2,
            Math.min(
              4,
              next
            )
          );
        });
      };

      const handleMouseDown = (
        e: React.MouseEvent
      ) => {

        setDragging(true);

        setLastMouse({
          x: e.clientX,
          y: e.clientY
        });
      };

      const handleMouseMove = (
        e: React.MouseEvent
      ) => {

        if (!dragging) {
          return;
        }

        const dx =
          e.clientX -
          lastMouse.x;

        const dy =
          e.clientY -
          lastMouse.y;

        setOffset(prev => ({
          x: prev.x + dx,
          y: prev.y + dy
        }));

        setLastMouse({
          x: e.clientX,
          y: e.clientY
        });
      };

      const handleMouseUp = () => {

        setDragging(false);
      };

      const resetView = () => {

        setZoom(1);

        setOffset({
          x: 0,
          y: 0
        });
      };

  if (!root) {

    return (
      <div>
        No tree
      </div>
    );
  }

  const nodes:
    PositionedNode[] = [];

  layoutTree(
    root,
    0,
    1000,
    500,
    nodes
  );

  return (

    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column"
      }}
    >

      <div
        style={{
          display: "flex",
          gap: 8,
          padding: 8,
          borderBottom: "1px solid #333",
          alignItems: "center"
        }}
      >

        <button
          onClick={() =>
            setZoom(z =>
              Math.min(4, z + 0.1)
            )
          }
        >
          +
        </button>

        <button
          onClick={() =>
            setZoom(z =>
              Math.max(0.2, z - 0.1)
            )
          }
        >
          -
        </button>

        <button
          onClick={resetView}
        >
          Reset
        </button>

        <span>
          Zoom: {Math.round(zoom * 100)}%
        </span>

      </div>

      <div
        style={{
          flex: 1,
          overflow: "hidden",
          cursor:
            dragging
              ? "grabbing"
              : "grab"
        }}

        onWheel={handleWheel}

        onMouseDown={
          handleMouseDown
        }

        onMouseMove={
          handleMouseMove
        }

        onMouseUp={
          handleMouseUp
        }

        onMouseLeave={
          handleMouseUp
        }
      >

        <svg
          width="100%"
          height="100%"
        >

          <g
            transform={`
              translate(
                ${offset.x}
                ${offset.y}
              )
              scale(${zoom})
            `}
          >

            {nodes.map(
              (
                item,
                index
              ) => {

                if (
                  item.parentX ===
                  undefined
                ) {
                  return null;
                }

                return (

                  <line
                    key={
                      "edge-" +
                      index
                    }
                    x1={
                      item.parentX
                    }
                    y1={
                      item.parentY
                    }
                    x2={
                      item.x
                    }
                    y2={
                      item.y
                    }
                    stroke="#999"
                  />

                );
              }
            )}

            {nodes.map(
              (
                item,
                index
              ) => {

                const n =
                  item.node;

                return (

                  <g
                    key={
                      "node-" +
                      index
                    }
                  >

                    <circle
                      cx={item.x}
                      cy={item.y}
                      r={22}
                      fill={
                        n.isLeaf
                          ? "#4caf50"
                          : "#1976d2"
                      }
                    />

                    <text
                      x={item.x}
                      y={item.y + 5}
                      textAnchor="middle"
                      fill="white"
                      fontSize="10"
                    >

                      {n.isLeaf

                        ? Number(
                            n.prediction
                          ).toFixed(1)

                        : `x${
                            (
                              n.featureIndex ??
                              0
                            ) + 1
                          }`}

                    </text>

                  </g>

                );
              }
            )}

          </g>

        </svg>

      </div>

    </div>

  );
}
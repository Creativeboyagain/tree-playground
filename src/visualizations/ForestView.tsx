import { TreeNode }
from "../algorithms/tree/TreeNode";

import ForestDiagnostics
from "./ForestDiagnostics";

import ForestSummary
from "./ForestSummary";

import {
  usePlaygroundStore
}
from "../store/usePlaygroundStore";

interface TreeInfo {

  root: TreeNode;

  features: number[];

  sampledIndices:
    number[];

  oobIndices:
    number[];
}

interface Props {

  trees: TreeInfo[];
}

function countNodes(
  node?: TreeNode
): number {

  if (!node) {
    return 0;
  }

  return (
    1 +
    countNodes(
      node.left
    ) +
    countNodes(
      node.right
    )
  );
}

function countLeaves(
  node?: TreeNode
): number {

  if (!node) {
    return 0;
  }

  if (
    node.isLeaf
  ) {
    return 1;
  }

  return (
    countLeaves(
      node.left
    ) +
    countLeaves(
      node.right
    )
  );
}

function maxDepth(
  node?: TreeNode
): number {

  if (!node) {
    return 0;
  }

  return (
    1 +
    Math.max(
      maxDepth(
        node.left
      ),
      maxDepth(
        node.right
      )
    )
  );
}

function average(
  values: number[]
): number {

  if (
    values.length === 0
  ) {

    return 0;
  }

  return (

    values.reduce(
      (
        sum,
        value
      ) =>
        sum + value,
      0
    )

    /

    values.length

  );
}

export default function ForestView({

  trees

}: Props) {
	
	 const {

        selectedTreeIndex,

        setSelectedTreeIndex

      } =
        usePlaygroundStore();

  const depthValues =
    trees.map(
      tree =>
        maxDepth(
          tree.root
        )
    );

  const nodeCounts =
    trees.map(
      tree =>
        countNodes(
          tree.root
        )
    );

  const leafCounts =
    trees.map(
      tree =>
        countLeaves(
          tree.root
        )
    );

  const uniqueCounts =
    trees.map(
      tree =>
        new Set(
          tree.sampledIndices
        ).size
    );

  const oobCounts =
    trees.map(
      tree =>
        tree.oobIndices.length
    );

  return (

    <div
      style={{
        width: "100%",
        height: "100%",

        display: "flex",

        flexDirection:
          "column"
      }}
    >

      <div
        style={{
          display: "grid",

          gridTemplateColumns:
            "repeat(auto-fill,minmax(140px,1fr))",

          gap: 10,

          padding: 10,

          overflowY:
            "auto",

          flex: 1
        }}
      >

        {trees.map(
          (
            tree,
            index
          ) => {

            const nodes =
              countNodes(
                tree.root
              );

            const leaves =
              countLeaves(
                tree.root
              );

            const depth =
              maxDepth(
                tree.root
              );

            return (

              <div
                key={index}

                onClick={() =>
                  setSelectedTreeIndex(
                    index
                  )
                }

                style={{

                  cursor:
                    "pointer",

                  border:

                    selectedTreeIndex ===
                    index

                      ? "2px solid #60a5fa"

                      : "1px solid #444",

                  borderRadius:
                    8,

                  padding: 6,

                  background:

                    selectedTreeIndex ===
                    index

                      ? "#22314d"

                      : "#1f2937"
                }}
			>

                <div>

                  Tree {
                    index + 1
                  }

                </div>

                <hr />

                <div>

                  Depth:
                  {" "}
                  {depth}

                </div>

                <div>

                  Nodes:
                  {" "}
                  {nodes}

                </div>

                <div>

                  Leaves:
                  {" "}
                  {leaves}

                </div>

                <ForestDiagnostics

                  sampledCount={
                    tree.sampledIndices.length
                  }

                  uniqueCount={
                    new Set(
                      tree.sampledIndices
                    ).size
                  }

                  oobCount={
                    tree.oobIndices.length
                  }

                  features={
                    tree.features
                  }

                />

              </div>

            );
          }
        )}

      </div>

      <ForestSummary

        treeCount={
          trees.length
        }

        avgDepth={
          average(
            depthValues
          )
        }

        avgNodes={
          average(
            nodeCounts
          )
        }

        avgLeaves={
          average(
            leafCounts
          )
        }

        avgUnique={
          average(
            uniqueCounts
          )
        }

        avgOob={
          average(
            oobCounts
          )
        }

      />

    </div>

  );
}
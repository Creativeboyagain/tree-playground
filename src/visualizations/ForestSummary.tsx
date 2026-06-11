interface Props {

  treeCount: number;

  avgDepth: number;

  avgNodes: number;

  avgLeaves: number;

  avgUnique: number;

  avgOob: number;
}

export default function ForestSummary({

  treeCount,

  avgDepth,

  avgNodes,

  avgLeaves,

  avgUnique,

  avgOob

}: Props) {

  return (

    <div
      style={{
        marginTop: 12,

        padding: 12,

        borderTop:
          "1px solid #444",

        fontSize: 12
      }}
    >

      <div>

        Trees:
        {" "}
        {treeCount}

      </div>

      <div>

        Avg Depth:
        {" "}
        {avgDepth.toFixed(1)}

      </div>

      <div>

        Avg Nodes:
        {" "}
        {avgNodes.toFixed(1)}

      </div>

      <div>

        Avg Leaves:
        {" "}
        {avgLeaves.toFixed(1)}

      </div>

      <div>

        Avg Unique Samples:
        {" "}
        {avgUnique.toFixed(1)}

      </div>

      <div>

        Avg OOB Samples:
        {" "}
        {avgOob.toFixed(1)}

      </div>

    </div>

  );
}
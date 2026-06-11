interface Props {

  sampledCount:
    number;

  uniqueCount:
    number;

  oobCount:
    number;

  features:
    number[];
}

export default function ForestDiagnostics({

  sampledCount,

  uniqueCount,

  oobCount,

  features

}: Props) {

  return (

    <div
      style={{
        marginTop: 8,

        paddingTop: 8,

        borderTop:
          "1px solid #444",

        fontSize: 10
      }}
    >

      <div>

        Bootstrap:
        {" "}
        {sampledCount}

      </div>

      <div>

        Unique:
        {" "}
        {uniqueCount}

      </div>

      <div>

        OOB:
        {" "}
        {oobCount}

      </div>

      <div>

        Features:
        {" "}

        {features
          .map(
            f =>
              `x${f + 1}`
          )
          .join(", ")}

      </div>

    </div>

  );
}
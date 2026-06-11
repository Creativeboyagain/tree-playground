interface Props {

  sampledIndices:
    number[];

  oobIndices:
    number[];
}

export default function OOBInspector({

  sampledIndices,

  oobIndices

}: Props) {

  return (

    <div
      style={{
        padding: 10,
        fontSize: 12
      }}
    >

      <div>

        Bootstrap samples:

        {" "}

        {
          sampledIndices.length
        }

      </div>

      <div>

        OOB samples:

        {" "}

        {
          oobIndices.length
        }

      </div>

      <div
        style={{
          marginTop: 8
        }}
      >

        OOB Ratio:

        {" "}

        {

          (
            oobIndices.length /

            (
              sampledIndices.length +
              oobIndices.length
            )

            * 100

          ).toFixed(1)

        }

        %

      </div>

    </div>

  );
}
interface Props {

  treeCount: number;

  selectedTree: number;

  onChange:
    (index: number) => void;
}

export default function ForestTreeSelector({

  treeCount,

  selectedTree,

  onChange

}: Props) {

  return (

    <div
      style={{
        padding: 8,
        borderBottom:
          "1px solid #444"
      }}
    >

      <label>

        Tree:

        {" "}

        <select

          value={
            selectedTree
          }

          onChange={e =>
            onChange(
              Number(
                e.target.value
              )
            )
          }

        >

          {Array.from(

            {
              length:
                treeCount
            },

            (_, i) => (

              <option
                key={i}
                value={i}
              >

                Tree {i + 1}

              </option>

            )

          )}

        </select>

      </label>

    </div>

  );
}
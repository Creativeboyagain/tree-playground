import "./Select.css";

interface Option {

  value: string;

  label: string;
}

interface SelectProps {

  label: string;

  value: string;

  options: Option[];

  onChange: (
    value: string
  ) => void;
}

export default function Select({

  label,

  value,

  options,

  onChange

}: SelectProps) {

  return (

    <div className="select-control">

      <label>
        {label}
      </label>

      <select
        value={value}
        onChange={(e) =>
          onChange(
            e.target.value
          )
        }
      >

        {options.map(
          option => (

            <option
              key={
                option.value
              }
              value={
                option.value
              }
            >
              {option.label}
            </option>

          )
        )}

      </select>

    </div>

  );
}
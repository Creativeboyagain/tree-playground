import "./Slider.css";

interface SliderProps {

  label: string;

  value: number;

  min: number;

  max: number;

  step?: number;

  onChange: (
    value: number
  ) => void;
}

export default function Slider({

  label,

  value,

  min,

  max,

  step = 1,

  onChange

}: SliderProps) {

  return (

    <div className="slider-control">

      <div className="slider-header">

        <span>{label}</span>

        <span>{value}</span>

      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) =>
          onChange(
            Number(
              e.target.value
            )
          )
        }
      />

    </div>

  );
}
import {
  useEffect,
  useRef
} from "react";

interface Props {

  X: number[][];

  y: number[];

  predict: (
    samples: number[][]
  ) => number[];
}

export default function RegressionPlot({

  X,
  y,
  predict

}: Props) {

  const canvasRef =
    useRef<
      HTMLCanvasElement
    >(null);

  useEffect(() => {

    const canvas =
      canvasRef.current;

    if (!canvas) {
      return;
    }

    const ctx =
      canvas.getContext(
        "2d"
      );

    if (!ctx) {
      return;
    }

    const width =
      canvas.width;

    const height =
      canvas.height;

    ctx.clearRect(
      0,
      0,
      width,
      height
    );

    const xs =
      X.map(
        row => row[0]
      );

    const minX =
      Math.min(...xs);

    const maxX =
      Math.max(...xs);

    const minY =
      Math.min(...y);

    const maxY =
      Math.max(...y);

    const normalizeX =
      (v: number) =>
        ((v - minX) /
          (maxX - minX)) *
        width;

    const normalizeY =
      (v: number) =>
        height -
        ((v - minY) /
          (maxY - minY)) *
          height;

    const grid: number[][] =
      [];

    const resolution =
      250;

    for (
      let i = 0;
      i < resolution;
      i++
    ) {

      const x =
        minX +
        (i /
          (resolution - 1)) *
          (maxX - minX);

      grid.push([x]);
    }

    const preds =
      predict(grid);

    ctx.beginPath();

    for (
      let i = 0;
      i < resolution;
      i++
    ) {

      const px =
        normalizeX(
          grid[i][0]
        );

      const py =
        normalizeY(
          preds[i]
        );

      if (i === 0) {

        ctx.moveTo(
          px,
          py
        );

      } else {

        ctx.lineTo(
          px,
          py
        );
      }
    }

    ctx.lineWidth = 2;
    ctx.strokeStyle =
      "#ff6b6b";
    ctx.stroke();

    for (
      let i = 0;
      i < X.length;
      i++
    ) {

      const px =
        normalizeX(
          X[i][0]
        );

      const py =
        normalizeY(
          y[i]
        );

      ctx.beginPath();

      ctx.arc(
        px,
        py,
        3,
        0,
        Math.PI * 2
      );

      ctx.fillStyle =
        "#4dabf7";

      ctx.fill();
    }

  }, [
    X,
    y,
    predict
  ]);

  return (

    <canvas
      ref={canvasRef}
      width={700}
      height={500}
      style={{
        width: "100%",
        height: "100%"
      }}
    />

  );
}
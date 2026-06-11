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

export default function DecisionBoundary({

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
        p => p[0]
      );

    const ys =
      X.map(
        p => p[1]
      );

    const minX =
      Math.min(...xs);

    const maxX =
      Math.max(...xs);

    const minY =
      Math.min(...ys);

    const maxY =
      Math.max(...ys);

    const grid = 4;

    for (
      let px = 0;
      px < width;
      px += grid
    ) {

      for (
        let py = 0;
        py < height;
        py += grid
      ) {

        const x =
          minX +
          (px / width) *
          (maxX - minX);

        const yv =
          maxY -
          (py / height) *
          (maxY - minY);

        const pred =
          predict([
            [x, yv]
          ])[0];

        ctx.fillStyle =
          pred === 0
            ? "rgba(100,150,255,0.25)"
            : pred === 1
            ? "rgba(255,120,120,0.25)"
            : "rgba(120,255,120,0.25)";

        ctx.fillRect(
          px,
          py,
          grid,
          grid
        );
      }
    }

    for (
      let i = 0;
      i < X.length;
      i++
    ) {

      const px =
        ((X[i][0] -
          minX) /
          (maxX - minX)) *
        width;

      const py =
        height -
        ((X[i][1] -
          minY) /
          (maxY - minY)) *
          height;

      ctx.beginPath();

      ctx.arc(
        px,
        py,
        4,
        0,
        Math.PI * 2
      );

      ctx.fillStyle =
        y[i] === 0
          ? "#4285f4"
          : y[i] === 1
          ? "#ea4335"
          : "#34a853";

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
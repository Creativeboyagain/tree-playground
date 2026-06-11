export function mse(
  yTrue: number[],
  yPred: number[]
): number {

  let sum = 0;

  for (
    let i = 0;
    i < yTrue.length;
    i++
  ) {

    const error =
      yTrue[i] -
      yPred[i];

    sum +=
      error * error;
  }

  return (
    sum /
    yTrue.length
  );
}

export function rmse(
  yTrue: number[],
  yPred: number[]
): number {

  return Math.sqrt(
    mse(
      yTrue,
      yPred
    )
  );
}

export function mae(
  yTrue: number[],
  yPred: number[]
): number {

  let sum = 0;

  for (
    let i = 0;
    i < yTrue.length;
    i++
  ) {

    sum += Math.abs(
      yTrue[i] -
      yPred[i]
    );
  }

  return (
    sum /
    yTrue.length
  );
}

export function r2(
  yTrue: number[],
  yPred: number[]
): number {

  const mean =
    yTrue.reduce(
      (a, b) => a + b,
      0
    ) /
    yTrue.length;

  let ssRes = 0;
  let ssTot = 0;

  for (
    let i = 0;
    i < yTrue.length;
    i++
  ) {

    ssRes +=
      (yTrue[i] -
        yPred[i]) **
      2;

    ssTot +=
      (yTrue[i] -
        mean) **
      2;
  }

  return (
    1 -
    ssRes / ssTot
  );
}
export function accuracy(
  yTrue: number[],
  yPred: number[]
): number {

  let correct = 0;

  for (
    let i = 0;
    i < yTrue.length;
    i++
  ) {

    if (
      yTrue[i] === yPred[i]
    ) {
      correct++;
    }
  }

  return (
    correct /
    yTrue.length
  );
}

export function precision(
  yTrue: number[],
  yPred: number[],
  positiveClass = 1
): number {

  let tp = 0;
  let fp = 0;

  for (
    let i = 0;
    i < yTrue.length;
    i++
  ) {

    if (
      yPred[i] ===
      positiveClass
    ) {

      if (
        yTrue[i] ===
        positiveClass
      ) {
        tp++;
      } else {
        fp++;
      }
    }
  }

  if (tp + fp === 0) {
    return 0;
  }

  return tp / (tp + fp);
}

export function recall(
  yTrue: number[],
  yPred: number[],
  positiveClass = 1
): number {

  let tp = 0;
  let fn = 0;

  for (
    let i = 0;
    i < yTrue.length;
    i++
  ) {

    if (
      yTrue[i] ===
      positiveClass
    ) {

      if (
        yPred[i] ===
        positiveClass
      ) {
        tp++;
      } else {
        fn++;
      }
    }
  }

  if (tp + fn === 0) {
    return 0;
  }

  return tp / (tp + fn);
}

export function f1(
  yTrue: number[],
  yPred: number[],
  positiveClass = 1
): number {

  const p =
    precision(
      yTrue,
      yPred,
      positiveClass
    );

  const r =
    recall(
      yTrue,
      yPred,
      positiveClass
    );

  if (p + r === 0) {
    return 0;
  }

  return (
    2 * p * r /
    (p + r)
  );
}
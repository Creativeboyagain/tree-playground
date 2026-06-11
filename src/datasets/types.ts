export interface Dataset {

  X: number[][];

  y: number[];

  name: string;

  type:
    | "classification"
    | "regression";
}
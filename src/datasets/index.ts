import { makeMoons } from "./moons";
import { makeCircles } from "./circles";
import { makeXor } from "./xor";
import { makeSpiral } from "./spiral";
import { makeBlobs } from "./blobs";

import { makeLinear } from "./linear";
import { makeSine } from "./sine";
import { makePolynomial } from "./polynomial";
import { makePiecewise } from "./piecewise";

export const classificationDatasets = {

  moons: makeMoons,

  circles: makeCircles,

  xor: makeXor,

  spiral: makeSpiral,

  blobs: makeBlobs
};

export const regressionDatasets = {

  linear: makeLinear,

  sine: makeSine,

  polynomial:
    makePolynomial,

  piecewise:
    makePiecewise
};
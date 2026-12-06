"use strict";
const utils = require("./utils");

function solvePartOne(data) {
  data = data.trim().split("\n");
  console.log(data);
}

function solvePartTwo(data) {}

const args = process.argv.slice(2);

const part = args[0] ?? 1;
const useExample = (!args[1] || args[1] === 'true') ?? true;
const solveFn = (part == 1 ? solvePartOne : solvePartTwo);

utils.solve(__filename, solveFn, useExample);
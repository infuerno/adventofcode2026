"use strict";
const utils = require("./utils");

function solvePartOne(data) {
  data = data.trim().split("\n").map(x => x = +x);
  // acc = [{id, count}]
  data = data.reduce((acc, curr) => {
    if (acc.some(x => x.id === curr)) {
      acc.find(y => y.id === curr).count++;
    } else {
      acc.push({id: curr, count: 1})
    }
    return acc;
  }, []);
  const result = data
    .sort((a, b) => b.count - a.count)
    .slice(0, 3)
    .map(x => x.id)
    .reduce((a,c) => a*c, 1)
  console.log(result);
}

function solvePartTwo(data) {
    data = data.trim().split("\n").map(x => x = +x);
  // acc = [{id, count}]
  data = data.reduce((acc, curr) => {
    if (acc.some(x => x.id === curr)) {
      acc.find(y => y.id === curr).count++;
    } else {
      acc.push({id: curr, count: 1})
    }
    return acc;
  }, []);
  const result = data
    .sort((a, b) => a.count - b.count)
    .slice(0, 3)
    .map(x => x.id)
    .reduce((a,c) => a*c, 1)
  console.log(result);
}

const args = process.argv.slice(2);

const part = args[0] ?? 1;
const useExample = (!args[1] || args[1] === 'true') ?? true;
const solveFn = (part == 1 ? solvePartOne : solvePartTwo);

utils.solve(__filename, solveFn, useExample);

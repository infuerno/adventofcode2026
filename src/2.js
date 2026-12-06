"use strict";
const utils = require("./utils");

const waypoints = ['r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v'];

function solvePartOne(data) {
  data = data.trim().split("");
  let position = 'r';
  let indexOfPosition = waypoints.indexOf(position) + 1;
  let result = 0;
  while (data.length > 0) {
    let next = data.shift(); 
    let indexOfNext = [...waypoints].splice(indexOfPosition).indexOf(next) + 1;
    result += indexOfNext;
    console.log(next, indexOfNext, result);
    indexOfPosition = waypoints.indexOf(next) + 1;
  }
}

function solvePartTwo(data) {
  data = data.trim().split("");
  let position = 'r';
  let indexOfPosition = waypoints.indexOf(position) + 1;
  let result = 0;
  while (data.length > 0) {
    const dataUnique = data.filter(utils.onlyUnique);
    const longestPossible = dataUnique.reduce((acc, next) => {
      let indexOfNext = [...waypoints].splice(indexOfPosition).indexOf(next) + 1;
      acc = indexOfNext > acc[0] ? [indexOfNext, next] : acc;
      return acc;
    }, [0, ''])
    let firstHalf = data.splice(0, data.indexOf(longestPossible[1]));
    let secondHalf = data.splice(data.indexOf(longestPossible[1]) + 1);
    data = [longestPossible[1]].concat(firstHalf).concat(secondHalf);
    let next = data.shift(); 
    let indexOfNext = [...waypoints].splice(indexOfPosition).indexOf(next) + 1;
    result += indexOfNext;
    console.log(next, indexOfNext, result);
    indexOfPosition = waypoints.indexOf(next) + 1;
  }
}

const args = process.argv.slice(2);

const part = args[0] ?? 1;
const useExample = (!args[1] || args[1] === 'true') ?? true;
const solveFn = (part == 1 ? solvePartOne : solvePartTwo);

utils.solve(__filename, solveFn, useExample);
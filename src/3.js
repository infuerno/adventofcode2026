"use strict";
const utils = require("./utils");

function solvePartOne(data) {
  data = data.trim().split("\n");

  const numColumns = data[0].length;
  const numRows = data.length;
  let squares = 0;

  for (var y = 0; y < numRows; y++) {
    for (var x = 0; x < numColumns; x++) {
      console.log("Checking column", x, "row", y);
      if (data[y][x] === "#") {
        console.log("Found TL tree at", x, y);
        for (var xx = x + 1; xx < numColumns; xx++) {
          if (data[y][xx] == "#") {
            console.log("Found TR tree at", xx, y);
            if (y + (xx - x) < numRows && data[y + (xx - x)][x] === "#") {
              console.log("Found BL tree at", x, y + (xx - x));
              if (data[y + (xx - x)][xx] === "#") {
                console.log("Found BR tree at", y + (xx - x), xx);
                console.log("\tFound a square size", xx - x);
                squares++;
              }
            }
          }
        }
      }
    }
  }
  console.log("Squares:", squares);
}

function solvePartTwo(data) {
  data = data.trim().split("\n");

  const numColumns = data[0].length;
  const numRows = data.length;
  let squares = 0;

  for (var y = 0; y < numRows; y++) {
    for (var x = 0; x < numColumns; x++) {
      console.log("Checking column", x, "row", y);
      if (data[y][x] === "#") {
        console.log("Found TL tree at", x, y);

        // check straight along for another tree
        console.log("Checking straight squares");
        for (var xx = x + 1; xx < numColumns; xx++) {
          if (data[y][xx] == "#") {
            console.log("Found TR tree at", xx, y);
            if (y + (xx - x) < numRows && data[y + (xx - x)][x] === "#") {
              console.log("Found BL tree at", x, y + (xx - x));
              if (data[y + (xx - x)][xx] === "#") {
                console.log("Found BR tree at", y + (xx - x), xx);
                console.log("\tFound a straight square size", xx - x);
                squares++;
              }
            }
          }
        }

        // check whole grid from 1 down and 1 across
        console.log("Checking rotated squares");
        console.log("TL tree is at", x, y);
        for (var yy = y + 1; yy < numColumns; yy++) {
          for (var xx = x + 1; xx < numColumns; xx++) {
            if (data[yy][xx] == "#") {
              console.log("Found TR tree at", xx, yy);
              const colBL = x - (yy - y);
              const rowBL = y + (xx - x);
              if (colBL >= numRows || rowBL >= numRows) continue;
              if (data[rowBL][colBL] === "#") {
                console.log("Found BL tree at", colBL, rowBL);
                const colBR = colBL + (xx - x);
                const rowBR = rowBL + (yy - y);
                if (colBR >= numRows || rowBR >= numRows) continue;
                if (data[rowBR][colBR] === "#") {
                  console.log("Found BR tree at", colBR, rowBR);
                  console.log("\tFound a rotated square");
                  squares++;
                }
              }
            }
          }
        }
      }
    }
  }
  console.log("Squares:", squares);
}

const args = process.argv.slice(2);

const part = args[0] ?? 1;
const useExample = (!args[1] || args[1] === 'true') ?? true;
const solveFn = (part == 1 ? solvePartOne : solvePartTwo);

utils.solve(__filename, solveFn, useExample);
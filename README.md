# Advent of Code 2026

![Advent of Code 2026](https://img.shields.io/badge/Advent%20of%20Code%202026-2%2F25-brightgreen)

[https://adventofcode.com/2026](https://adventofcode.com/2026)

## Initial setup

1. Set up repo with files from previous year, `npm init -y`, `npm i dotenv`
2. Copy `.env.example` to `.env` and populate vars

## Solve daily

1. Copy `template.js` to n.js where n = day number e.g. `1.js`
2. Create n-example.txt (e.g. `1-example.txt`) with example input from that day's puzzle description
3. Write code for part 1
4. Run src/n.js (e.g. `node src/1.js [part] [useExample]`) to run part 1 with the example input e.g. `node src/1.js 1 true`
5. Once this gives the correct answer, update to use real input: `node src/1.js 1 false`
6. Enter result on AOC site and if correct rinse and repeat for part 2: `node src/1.js 2` etc

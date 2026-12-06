// const axios = require("axios");
const fs = require("fs");
const os = require("os");

require("dotenv").config();

// usage: array.filter(onlyUnique) e.g. [1,2,3,1].filter(onlyUniqye) gives [1,2,3]
exports.onlyUnique = (value, index, self) => {
  return self.indexOf(value) === index;
};

let getDataForDay = async (day) => {
  const SESSION_TOKEN = process.env.SESSION_TOKEN;
  if (!SESSION_TOKEN) {
    console.error("Session token not found, please check");
    return;
  }
  const YEAR = process.env.YEAR;
  if (!YEAR) {
    console.error("Year not found, please check");
    return;
  }

  try {
    const response = await fetch(`https://adventofcode.com/${YEAR}/day/${day}/input`, {
      headers: {
        Cookie: `session=${SESSION_TOKEN};`,
      },
    });
    //return response.data.split("\n").filter((x) => x != "");
    return await response.text();
  } catch (error) {
    console.error(error.response.data);
  }
};

exports.solve = async (
  filename,
  solveFn = solvePartOne,
  useExample = false
) => {
  let pathSeperator = os.platform().startsWith("win") ? "\\" : "/";
  let day = filename
    .split(__dirname + pathSeperator)
    .pop()
    .replace(".js", "");

  let file = `data${pathSeperator}${day}${
    useExample ? "-example" : ""
    // useExample ? (day == 1 ? "-example" : "-example-" + day) : ""
  }.txt`;
  if (!fs.existsSync(file)) {
    if (useExample) {
      console.error(`Can't find example input ${file}, please create`);
      return;
    } else {
      console.log(`No local file found, downloading data for day: ${day}`);
      const data = await getDataForDay(day);
      fs.writeFileSync(file, data);
    }
  }
  console.log(`Using local data file ${file}`);

  const data = fs.readFileSync(file).toString();
  console.log("Executing function", solveFn.name);
  solveFn(data);
};

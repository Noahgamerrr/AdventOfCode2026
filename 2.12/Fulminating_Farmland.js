const fs = require("fs");

const input = fs.readFileSync("./input.txt").toString();
const pathSection = "roygbv";
let totalPath = 0;
let lastPoint = "r";

for (let char of input) {
    const nextPos = pathSection.indexOf(char);
    const lastPos = pathSection.indexOf(lastPoint);
    let newPath = nextPos - lastPos;
    if (newPath <= 0) newPath += 6;
    totalPath += newPath;
    lastPoint = char;
}

console.log(totalPath);
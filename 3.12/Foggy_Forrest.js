const fs = require("fs");

const input = fs.readFileSync("./input.txt").toString();
const lines = input.split("\r\n");
const totalLength = lines.length;
let totalSquares = 0;

for (let i = 1; i <= totalLength; i++) {
    for (let idx = 0; idx < totalLength - i; idx++) {
        for (let jdx = 0; jdx < totalLength - i; jdx++) {
            let tl = lines[idx][jdx];
            let tr = lines[idx][jdx + i];
            let bl = lines[idx + i][jdx];
            let br = lines[idx + i][jdx + i];
            if (tl == '#' && tr == '#' && bl == '#' && br == '#')
                totalSquares++;
        }
    }
}
console.log(totalSquares);
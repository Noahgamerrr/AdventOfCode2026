const fs = require("fs");

const input = fs.readFileSync("./input.txt").toString();
const lines = input.split("\r\n");
const occurrences = lines.reduce((acc, curr) => {
    acc[curr] ??= 0;
    acc[curr]++;
    return acc;
}, {});
const topThree = Object.keys(occurrences)
    .sort((a, b) => occurrences[b] - occurrences[a])
    .slice(0, 3);

const result = topThree.reduce((acc, curr) => acc * curr, 1);
console.log(result);
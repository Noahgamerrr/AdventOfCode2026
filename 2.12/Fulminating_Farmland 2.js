const fs = require("fs");

const input = fs.readFileSync("./input.txt").toString();
const pathSection = "rvbgyo";
let totalPath = 0;
let occurrences = { r: 1 };
let lastPoint = null;

for (let char of input) {
    occurrences[char] ??= 0;
    occurrences[char]++;
}

for (let instruction of pathSection) {
    const occurrence = occurrences[instruction];
    if (!occurrence) continue;
    totalPath += (occurrence - 1) * 6;
    if (lastPoint) {
        const inverseDistance = pathSection.indexOf(instruction) - 
            pathSection.indexOf(lastPoint);
        totalPath += 6 - inverseDistance;
    }
    lastPoint = instruction;
}


console.log(totalPath);
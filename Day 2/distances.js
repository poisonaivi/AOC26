const fs = require('node:fs'), colorMap = new Map([["r", 1], ["o", 2], ["y", 3], ["g", 4], ["b", 5], ["v", 6]]), program = fs.readFileSync("Day 2/program.txt", "utf8").split("").map((c) => colorMap.get(c));
var colorCt = new Array(6).fill(0), current = 1, dist = 0;
for (let i = 0; i < program.length; i++) {
    dist += (program[i] - current + 5) % 6 + 1;
    current = program[i];
    colorCt[program[i] - 1]++;
}
console.log("distance: " + dist + "\nmax dist: " + (colorCt.reduce((x,y) => x+y, 0) * 6 - 5));
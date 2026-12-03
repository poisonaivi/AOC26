const fs = require('node:fs');
const program = [...fs.readFileSync("Day 2/program.txt", "utf8")].map((c) => "roygbv".search(c));
var current = 1;
var dist = 0;
for (let i = 0; i < program.length; i++) {
    dist += (program[i] - current + 5) % 6 + 1;
    current = program[i];
}
console.log("distance: " + dist + "\nmax dist: " + (program.length * 6 - 5));
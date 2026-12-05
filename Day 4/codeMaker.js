const fs = require("node:fs"), codes = [fs.readFileSync("Day 4/codes.txt", "utf8").replaceAll("?", ".").replaceAll("\n", "")];
// const fs = require("node:fs"), codes = fs.readFileSync("Day 4/codes.txt", "utf8").replaceAll("?", ".").split("\n");

sum = 0;
codes.forEach(c => {
    a:
    for (var i = 1; i < c.length; i++) { // iterate over each possible offset
        l = c.length;
        pass = false;
        b:
        for (let j = 0; j < l; j++) { // go over each letter in the code
            pass = true;
            for (let k = j + i; k < l; k += i) { // look at each shift forward from offset = i and index = j
                if (c[j] != "." && ![c[j],"."].includes(c[k])) {
                    // collision
                    pass = false;
                    break b;
                }
            }
        }
        if (pass) {
            break a;
        }
    }
    sum += i;
});
console.log(sum);
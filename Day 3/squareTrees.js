const fs = require("node:fs"), treeMap = fs.readFileSync("Day 3/map.txt", "utf8").split("\n");
const height = treeMap.length, width = treeMap[0].length;
var gridSquares = squares = 0;
for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
        if (treeMap[y][x]=="#") {
            for (let b = y; b < height; b++) {
                for (let a = x + 1; a < width; a++) {
                    if (treeMap[b][a]=="#"&&x-b+y>=0&&b+a-x<height&&treeMap[y+a-x][x-b+y]=="#"&&treeMap[b+a-x][a-b+y]=="#") {
                        squares++;
                        if (b==y) gridSquares++;
                    }
                }
            }
        }
    }
}
console.log("All squares: " + squares + "\nAligned squares: " + gridSquares);
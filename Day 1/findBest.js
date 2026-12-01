var ids;
const modesToFind = 3;

main();

async function main() {
    var product = 1;
    await loadAndSortIds('Day 1/ids.txt');
    console.log(modesToFind + " most frequent numbers:");
    for (let i = 0; i < modesToFind; i++) {
        product = product * findAndRemoveMode();
    }
    console.log("Their product is " + product + "\n");
    var product = 1;
    await loadAndSortIds('Day 1/ids.txt');
    console.log(modesToFind + " rarest numbers:");
    for (let i = 0; i < modesToFind; i++) {
        product = product * findAndRemoveRarest();
    }
    console.log("Their product is " + product + "\n");
}

async function loadAndSortIds(path) {
    ids = (await require('node:fs/promises').readFile(path, 'utf8')).split("\n");
    ids = ids.sort();
}

function findAndRemoveMode() {
    var currentRun = 0;
    var currentRunStart = 0;
    var bestRun = 0;
    var bestRunStart;
    var best = ids[0];

    for (let i = 0; i < ids.length; i++) {
        if (ids[i] != ids[i - 1]) {
            if (currentRun > bestRun) {
                bestRun = currentRun;
                bestRunStart = currentRunStart;
                best = ids[i - 1];
            }
            currentRunStart = i;
            currentRun = 1;
        } else {
            currentRun++
        }
    }
    ids = ids.slice(0, bestRunStart).concat(ids.slice(bestRunStart + bestRun, ids.length));
    console.log(best + " with " + bestRun + " occurances");
    return best;
}

function findAndRemoveRarest() {
    var currentRun = Number.MAX_SAFE_INTEGER;
    var currentRunStart = 0;
    var bestRun = Number.MAX_SAFE_INTEGER;
    var bestRunStart;
    var best = ids[0];

    for (let i = 0; i < ids.length; i++) {
        if (ids[i] != ids[i - 1]) {
            if (currentRun < bestRun) {
                bestRun = currentRun;
                bestRunStart = currentRunStart;
                best = ids[i - 1];
            }
            currentRunStart = i;
            currentRun = 1;
        } else {
            currentRun++
        }
    }
    ids = ids.slice(0, bestRunStart).concat(ids.slice(bestRunStart + bestRun, ids.length));
    console.log(best + " with " + bestRun + " occurances");
    return best;
}

"use strict";
process.stdin.resume();
process.stdin.setEncoding("utf-8");

function print(x) {
  console.log(x);
}
let inputString = "";
let currentLine = 0;

process.stdin.on("data", (inputStdin) => {
  inputString += inputStdin;
});
process.stdin.on("end", () => {
  inputString = inputString.split("\n");
  main();
});
function readline() {
  return inputString[currentLine++];
}

// ********** Code Start **********

function main() {
  let n = parseInt(readline());

  for (let i = 0; i < n; i++) {
    let len = parseInt(readline());
    let arr = readline().trim().split(" ").map(Number);

    let pos = [];
    for (let j = 0; j < len; j++) {
      pos[arr[j]] = j;
    }

    let steps = 0;
    let lastPos = 0;

    for (let j = len; j >= 1; j--) {
      let currentPos = pos[j];

      steps += Math.abs(lastPos - currentPos);
      lastPos = currentPos;
    }

    print(steps);
  }
}

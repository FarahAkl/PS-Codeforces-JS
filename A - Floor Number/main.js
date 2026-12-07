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
  let n = Number(readline());

  for (let i = 0; i < n; i++) {
    let [x, y] = readline().trim().split(/\s+/).map(Number);

    if (x <= 2) {
      print(1);
    } else {
      print(Math.ceil((x - 2) / y) + 1);
    }
  }
}

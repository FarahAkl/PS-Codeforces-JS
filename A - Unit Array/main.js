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
    let x = Number(readline().trim());
    let arr = readline().trim().split(/\s+/).map(Number);
    let sum = 0;
    let mul = 1;
    for (let j = 0; j < x; j++) {
      sum += arr[j];
      mul *= arr[j];
    }

    let count = 0;

    while (sum < 0 || mul < 0) {
      sum += 2;
      mul *= -1;
      count++;
    }

    print(count);
  }
}

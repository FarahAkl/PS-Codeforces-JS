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
  let t = parseInt(readline());

  for (let x = 0; x < t; x++) {
    let n = parseInt(readline());
    let arr = readline().trim().split(" ").map(Number);

    let i = 0;
    let j = n - 1;
    let w_i = 0;
    let w_j = 0;
    let answer = 0;

    while (i <= j) {
      if (w_i <= w_j) {
        w_i += arr[i];
        i++;
      } else {
        w_j += arr[j];
        j--;
      }

      if (w_i === w_j) {
        answer = i + (n - 1 - j);
      }
    }
    print(answer);
  }
}

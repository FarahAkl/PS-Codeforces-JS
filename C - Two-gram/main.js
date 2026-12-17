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
  let str = readline().trim().split("");
  let dbl = [];
  let pos = [];

  for (let i = 0; i < n - 1; i++) {
    pos.push(1);
  }

  for (let i = 0; i < n - 1; i++) {
    dbl.push(str[i] + str[i + 1]);
  }

  for (let i = 0; i < dbl.length - 1; i++) {
    for (let j = i; j < dbl.length; j++) {
      if (dbl[i] === dbl[j]) {
        pos[i]++;
      }
    }
  }

  print(dbl[pos.indexOf(Math.max(...pos))]);
}

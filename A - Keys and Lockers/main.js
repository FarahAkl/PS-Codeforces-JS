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
    let numKeys = parseInt(readline());
    let arr = readline().trim().split(" ").map(Number);

    let arrFilterd = arr.filter((num) => num % 3 === 0 || num % 3 === 1);
    print(arrFilterd.length === 0 ? -1 : Math.min(...arrFilterd));
  }
}

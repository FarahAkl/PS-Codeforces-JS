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
    let n = Number(readline().trim());
    let arr = readline().trim().toLowerCase().split('');
    let str = [arr[0]];
    for (let j = 1; j < n; j++) {
      if (arr[j] !== arr[j - 1]) {
        str.push(arr[j]);
      }
    }

    print(str.join("") === "meow" ? "YES" : "NO");
  }
}

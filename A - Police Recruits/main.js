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
  let arr = readline().trim().split(/\s+/).map(Number);
  let crime_num = 0;
  let hired_police = 0;

  for (let i = 0; i < n; i++) {
    if (arr[i] > 0) {
      hired_police += arr[i];
    } else {
      if (hired_police > 0) {
        hired_police--;
      } else {
        crime_num++;
      }
    }
  }

  print(Math.abs(crime_num));
}

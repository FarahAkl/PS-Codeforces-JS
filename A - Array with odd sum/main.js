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
    let count = Number(readline());
    let arr = readline().trim().split(/\s+/).map(Number);

    let total = 0;
    let hasOdd = false;
    let hasEven = false;

    for (let j = 0; j < count; j++) {
      arr[j] % 2 === 0 ? (hasEven = true) : (hasOdd = true);
      total += arr[j];
    }

    total % 2 !== 0 || (hasOdd && hasEven) ? print("YES") : print("NO");
  }
}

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
  let arr = [];
  for (let j = 0; j < 3; j++) {
    arr.push(parseInt(readline()));
  }

  let a = (arr[0] + arr[1]) * arr[2];
    let b = arr[ 0 ] * ( arr[ 1 ] + arr[ 2 ] );
    let c = arr[ 0 ] * arr[ 1 ] * arr[ 2 ];
    let d = arr[ 0 ] + arr[ 1 ] + arr[ 2 ];
  print(Math.max(a, b, c, d));
}

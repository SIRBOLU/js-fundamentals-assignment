// Challenge 3- Even or Odd Checker

let evenCounter = 0;
let oddCounter = 0;

for (let i = 1; i <= 20; i++) {
  if (i % 2 > 0) {
    console.log(`${i} is an odd number`);
    evenCounter++;
  } else {
    console.log(`${i} is an even number`);
    oddCounter++;
  }
}

console.log("Summary:");
console.log("Even numbers:", evenCounter);
console.log("Odd numbers:", oddCounter);

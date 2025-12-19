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

// Outcome
// 1 is an odd number
// 2 is an even number
// 3 is an odd number
// 4 is an even number
// 5 is an odd number
// 6 is an even number
// 7 is an odd number
// 8 is an even number
// 9 is an odd number
// 10 is an even number
// 11 is an odd number
// 12 is an even number
// 13 is an odd number
// 14 is an even number
// 15 is an odd number
// 16 is an even number
// 17 is an odd number
// 18 is an even number
// 19 is an odd number
// 20 is an even number
// Summary:
// Even numbers: 10
// Odd numbers: 10

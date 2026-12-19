let number = Number(prompt("Enter Number:"));

if (Number.isNaN(number)) {
  console.log("Result: Invalid Number");
} else if (number % 2 === 0) {
  console.log("Result: Even Number");
} else {
  console.log("Result: Odd Number");
}
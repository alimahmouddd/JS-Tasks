let age = Number(prompt("Please enter your age:"));

if (Number.isNaN(age) || age < 0) {
  console.log("Invalid age.");
} else if (age < 6) {
  console.log("Ticket Price is Free.");
} else if (age >= 6 && age <= 17) {
  console.log("Ticket Price is 50 EGP.");
} else if (age >= 18 && age <= 59) {
  console.log("Ticket Price is 100 EGP.");
} else {
  console.log("Ticket Price is 40 EGP.");
}
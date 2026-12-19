let employeeName = prompt("Enter your name:");

let monthlySalary = prompt("Enter your monthly salary:");

let yearlySalary = monthlySalary * 12;

let tax = yearlySalary * 0.1;

console.log(employeeName + " earns " + yearlySalary + " per year.");
console.log(employeeName + " earns " + yearlySalary + " before tax and earns " +  (yearlySalary - tax) + " after tax per year.");
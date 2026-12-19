let ProductName = prompt("Please enter the product name:");
let ProductPrice = prompt("Please enter the product price:");
let ProductQuantity = prompt("Please enter the product quantity:");
let TotalCost = ProductPrice * ProductQuantity;
const TaxRate = 0.14;

let isConfirmed = confirm("Confirm purchase of " + ProductName + "?");

if (isConfirmed) {
  let totalWithTax = TotalCost + (TotalCost * TaxRate);
  console.log("Confirmed! Total with tax: " + totalWithTax + " $ ");
} else {
  console.log("Purchase cancelled.");
}
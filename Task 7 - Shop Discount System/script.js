let totalItemsPrice = Number(prompt("Please enter the total items price:"));

if (Number.isNaN(totalItemsPrice) || totalItemsPrice < 0) {
  console.log("Invalid total items price.");
} else {
  let discountRate = 0;

  if (totalItemsPrice >= 2000) {
    discountRate = 0.2;
  } else if (totalItemsPrice >= 1000) {
    discountRate = 0.1;
  } else if (totalItemsPrice >= 500) {
    discountRate = 0.05;
  }

  let discountAmount = totalItemsPrice * discountRate;
  let finalPrice = totalItemsPrice - discountAmount;

  console.log("Original price: " + totalItemsPrice);
  console.log("Discount amount: " + discountAmount);
  console.log("Final price: " + finalPrice);
}
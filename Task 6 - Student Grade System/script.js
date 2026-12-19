let Grade = prompt("Please enter your grade (0-100):");

if (Number.isNaN(Grade) || Grade < 0 || Grade > 100) {
  console.log("Invalid grade.");
} else if (Grade >= 90) {
  console.log("Excellent.");
} else if (Grade >= 80 && Grade < 90) {
  console.log("Very Good.");
} else if (Grade >= 70 && Grade < 80 ){
    console.log("Good.");
} else if (Grade >= 50 && Grade < 70){
    console.log("Pass.");
} else if (Grade < 50){
    console.log("Failed.");
}
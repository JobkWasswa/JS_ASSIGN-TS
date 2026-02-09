

// Part 1: Arrays & Accessing Data
// Creating an array of football teams
const teams = ["Chelsea", "Man City", "Wolves", "Arsenal", "PSG", "Liverpool"];

// Printing the first and third items
console.log("First team:", teams[0]);
console.log("Third team:", teams[2]);


// Part 2: Functions
// Function that prints person information
function describePerson(name, age, nationality) {
    console.log("Name: " + name + ", Age: " + age + ", Nationality: " + nationality);
}

// function call
describePerson("Alex", 24, "Canadian");


// Part 3: Conditionals 
let testScore = 78;

// Checking if the score is a pass or fail
if (testScore > 50) {
    console.log("Pass");
} else {
    console.log("Fail");
}


// Part 4: Loops
// Loop that counts from 1 to 50
for (let i = 1; i <= 50; i++) {
    console.log(i);
}


// Part 5: Data Types 
let myString = "Hello World"; // String
let myNumber = 100;           // Number
let isLearning = true;        // Boolean

console.log(myString);
console.log(myNumber);
console.log(isLearning);


// Part 6: Logical Operators

// AND (&&) - Both must be true
let submittedAssignment = true;
let passedTest = true;

if (submittedAssignment && passedTest) {
    console.log("Certificate awarded");
} else {
    console.log("Requirements not met");
}

// OR (||) atleast one is true
let isLoyaltyMember = false;
let hasPromoCoupon = true;

if (isLoyaltyMember || hasPromoCoupon) {
    console.log("Discount applied");
}

// NOT (!) 
let underMaintenance = false;

if (!underMaintenance) {
    console.log("System available");
} else {
    console.log("System temporarily unavailable");
}
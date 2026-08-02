// app.js 
// Follow the TODO steps in order. Run with: node app.js 

// TODO 1: Bring in the three functions from helper.js 
// Reminder: const { getFullName, getBirthYear, getStatus } = require("./someFileName") 
const { getFullName, getBirthYear, getStatus } = require("./helper.js");

// TODO 2: Bring in the fs tool 
// Reminder: const fs = require("moduleName") 
const fs = require('fs')

// TODO 3: Make three variables: firstName, lastName, and age. Use your own. 
let firstName = "Raiza Lhyn";
let lastName = "Gloria";
let age = 20;

// TODO 4: Call the three functions and store each answer in a variable. 
const fullName = getFullName(firstName, lastName);
const birthYear = getBirthYear(age);
const status = getStatus(age);

// TODO 5: Print the full name, the birth year, and the status using console.log 
console.log(`Full Name: ${fullName}`);
console.log(`Birth Year: ${birthYear}`);
console.log(`Status: ${status}`);

// TODO 6: Save the three answers into a file named info.txt using fs.writeFileSync 
let output = `Full Name: ${fullName}
Birth Year: ${birthYear}
Status: ${status}`;

fs.writeFileSync("info.txt", output);

// TODO 7: Print a message that says the file was saved.
console.log(`Saved to info.txt`);
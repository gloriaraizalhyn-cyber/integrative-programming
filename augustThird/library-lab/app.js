// app.js
// Run with: node app.js

// TODO 1: Import the three functions from library.js
const { greet, total, status } = require("./library.js")

// TODO 2: Import the fs core module
const fs = require('fs')

// TODO 3: Call each function and store each answer in a variable.
let name = greet("Juana")
let totalPrice = total(2000, 3)
let copies = status(4)

// TODO 4: Print each result using console.log
console.log(`${name}!`)
console.log(totalPrice)
console.log(copies)

let text = 
`greet: ${name}!
total: ${totalPrice} 
status: ${copies}`

// TODO 5: Save ONE result into a file named result.txt
fs.writeFileSync("result.txt", text)

// TODO 6: Print a message that says the file was saved.
console.log(`Saved to result.txt`)
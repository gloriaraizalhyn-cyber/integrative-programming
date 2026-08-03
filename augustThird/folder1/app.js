//imports
const {getProductName, getPrice, getAgeStatus} = require("./store.js")

const fs = require('fs')

//outputs
let name = getProductName("Juan")
let price = getPrice(500, 1000)
let age = getAgeStatus(27)

console.log(name)
console.log(price)
console.log(age)

let text = `I bought ${name} and the price is ${price}. I am age ${age}`

fs.writeFileSync("note.txt", text)
//Frontend Services

/**
 * Get the product of the customer
 * Get the price of the product
 * Get the age of the customer
 */
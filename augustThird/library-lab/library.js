// library.js
function greet(name) {
 return "Welcome, " + name
}
function total(price, quantity) {
 return price * quantity
}
function status(copies) {
 if (copies > 0) {
 return "Available"
 } else {
 return "Out of stock"
 }
}
module.exports = { greet, total, status }
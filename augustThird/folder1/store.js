/**
 * Get the product of the customer
 * Get the price of the product
 * Get the age of the customer
 */

function getProductName(prodName) {
    return prodName
}

function getPrice(item1, item2) {
    return item1+item2
}

function getAgeStatus(age) {
    if (age>=18) {
        return "Adult"
    } else {
        return "Minor"
    }
}


module.exports = {getProductName, getPrice, getAgeStatus}

//Backend Services
//Export
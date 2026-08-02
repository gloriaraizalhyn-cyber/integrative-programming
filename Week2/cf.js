/**
 * 
 * variable false
 * IF true and true
 * print true
 * 
 */
//AND -> RANGE

const grade = 72
//GOOD - Once JavaScript finds a TRUE condition, it executes that block and skips all the remaining else ifs.
if (grade >= 75 || grade <= 80) {
    console.log("GOOD");
} else if (grade >= 81 || grade <= 90) {
    console.log("GREAT");
} else if (grade >= 91 || grade <= 100) {
    console.log("EXCELLENT");
} 

const age = 18
const hasID = true //if false nothing will output

if(age <=13 || hasID) {
    console.log("has Discount")
}

let score = 75
let result = score >= 75 ? "PASSED" : "FAILED" 
console.log(result)
// ? = if
// : = else
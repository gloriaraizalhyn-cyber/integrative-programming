// Part A
let name = "Raiza"
let age = 20.5
let isStudent = true

console.log(`Hi, My name is ${name} and I am ${age} years old`)

console.log(typeof name)
console.log(typeof age)
console.log(typeof isStudent)


//part B
let num1 = 4
let num2 = 3

let sum = num1 + num2
let diff = num1 - num2
let prod = num1 * num2

console.log(sum)
console.log(diff)
console.log(prod)

if (num1 > num2) {
    console.log(`${num1} is greater than ${num2}`)
} else if (num1 < num2) {
    console.log(`${num1} is less than ${num2}`)
} else {
    console.log(`if the number is equal`)
}

if (num1 % 2 ==0) {
console.log("even")
} else {
    console.log("odd")
}

//Part C

for (let i=5; i>=1; i--) {
 console.log(i)
}

//index = starts with zero
//elemets starts with 1
const numGrades = [92, 78, 85, 60]
//let countPassed = 0
//for (let grades of numGrades) {
//    console.log(grades)
//    if (grades >= 75) {
//        countPassed++;
//    }
//}
//console.log(`Total Passed ${countPassed}`)

let max = numGrades[0]
for (let grades of numGrades) {
        if(grades > max) {
            grades = max;
        }
}
console.log(max)
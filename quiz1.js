//Part A. Variable and a Calculation
let name = "Raiza"
let birthYear = "2006"
let currentYear = "2026"
let age = currentYear-birthYear

console.log(`${name} is about ${age} years old`)



//Part B
let a = 18
let b = 23
let sum = a+b
let ave = sum/2

console.log(`Sum: ${sum}`)
console.log(`Average: ${ave}`)

if (a>b){
    console.log(`${a} is greater than ${b}`)
} else if(a<b) {
    console.log(`${a} is less than ${b}`)
} else {
    console.log(`${a} is equal to ${b}`)
}



//Part C

let sum=0
for (let i=1; i<=10; i++) {
    if(i%3===0) {
        sum+=i
        console.log(i)
    }
}
console.log(`Total: ${sum}`)



//Part D
const numScores = [70, 95, 82, 60, 88]
let max = numScores[0]
for (let scores of numScores) {
   console.log(scores)
    if(scores > max) {
        max = scores;
        }
}
console.log(`Highest: ${max}`)



//Part E
let student = [
    {name: "Raiza", age: "20", grade:"98", enrolled: true},
    {name: "Mark", age: "21", grade:"72", enrolled: true},
    {name: "Lalaine", age: "19", grade:"86", enrolled: true},
    {name: "Kevin", age: "20", grade:"77", enrolled: true}
]

let countPassed = 0;
for (let i of student) {
    if (i.grade >=75) {
        console.log(`${i.name}: ${i.grade}`)
        countPassed++
    }
}
 
console.log(`Passed: ${countPassed}`)
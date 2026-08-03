let colors = ["blue", "red", "yellow"]
//pop
//push
//splice

colors.pop()
colors.push("violet")
console.log(colors)

//FOR EACH LOOP
for (let kulay of colors) {
    console.log(kulay)
}


let grades = [92, 85, 78, 90, 88]
let passed = 0

for (let grado of grades) {
    console.log(grado)
    if (grado >= 90) {
        passed = passed + 1
        console.log(passed)
    }
}

console.log("Passed students are only ", passed)
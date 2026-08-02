let students = [
    {name: "Anna", grade: 92},
    {name: "Ben", grade: 68},
    {name: "Cita", grade: 85},
    {name: "Dan", grade: 74},
    {name: "Ella", grade: 90}
];

let countPassed = 0;
for (let i of students) {
    if (i.grade >= 75) {
        console.log(`${i.name} - ${i.grade} - Passed`);
        countPassed = countPassed + 1
    } else {
        console.log(`${i.name} - ${i.grade} - Failed`);
    };
};

console.log(`Total passed: ${countPassed}`)
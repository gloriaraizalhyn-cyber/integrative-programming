// helper.js 
function getFullName(firstName, lastName) { 
return firstName + " " + lastName 
} 
function getBirthYear(age) { 
return 2025 - age 
} 
function getStatus(age) { 
if (age >= 18) { 
return "Adult" 
} else { 
return "Minor" 
} 
} 
module.exports = { getFullName, getBirthYear, getStatus }

const fs = require('fs');

// 1. CREATE a file
fs.writeFileSync('student.txt', 'Name: Nitya\nAge: 20');
console.log("File created successfully!");

// 2. READ the file
let data = fs.readFileSync('student.txt', 'utf8');
console.log("\nFile Content:");
console.log(data);

// 3. UPDATE the file
fs.appendFileSync('student.txt', '\nCourse: CSE');
console.log("\nFile updated successfully!");

data = fs.readFileSync('student.txt', 'utf8');
console.log("\nUpdated Content:");
console.log(data);

// 4. DELETE the file
fs.unlinkSync('student.txt');
console.log("\nFile deleted successfully!");

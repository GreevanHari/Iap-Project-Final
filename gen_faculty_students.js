const fs = require('fs');
const path = require('path');

const firstNames = ['Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyaansh', 'Ayaan', 'Krishna', 'Ishaan'];
const lastNames = ['Kumar', 'Singh', 'Sharma', 'Verma', 'Gupta', 'Yadav', 'Patel', 'Reddy', 'Chauhan', 'Thakur'];
const departments = ['Computer Science', 'Mathematics', 'Physics', 'Engineering', 'Literature', 'Biology', 'Chemistry', 'History'];
const courses = ['CS101', 'CS202', 'MA101', 'PH301', 'EN201'];
const grades = ['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'D', 'F'];

function getRandomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function getRandomItem(arr) { return arr[getRandomInt(0, arr.length - 1)]; }

const students = [];
let idCounter = 101;

departments.forEach(dept => {
  for (let i = 0; i < 30; i++) {
    const student = {
      id: "S" + idCounter,
      name: getRandomItem(firstNames) + ' ' + getRandomItem(lastNames),
      major: dept,
      grade: getRandomItem(grades),
      attendance: getRandomInt(45, 100) + '%',
      course: getRandomItem(courses)
    };
    students.push(student);
    idCounter++;
  }
});

const filePath = path.join(__dirname, 'client', 'src', 'pages', 'FacultyStudents.jsx');
let content = fs.readFileSync(filePath, 'utf8');

const replacement = "const initialStudents = [\n  " + students.map(s => {
  return `{ id: '${s.id}', name: '${s.name}', major: '${s.major}', grade: '${s.grade}', attendance: '${s.attendance}', course: '${s.course}' }`;
}).join(",\n  ") + "\n]\n\nexport default function FacultyStudents(";

const prefix = content.split('const initialStudents = [')[0];
const suffix = content.split('export default function FacultyStudents(')[1];

fs.writeFileSync(filePath, prefix + replacement + suffix);
console.log('Successfully updated FacultyStudents.jsx');

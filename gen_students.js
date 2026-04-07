const fs = require('fs');
const path = require('path');

const firstNames = ['Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyaansh', 'Ayaan', 'Krishna', 'Ishaan', 'Shaurya', 'Atharv', 'Advik', 'Pranav', 'Advaith', 'Aaryan', 'Dhruv', 'Kabir', 'Ritvik', 'Aarush', 'Kian', 'Darsh', 'Veer', 'Aadil', 'Aakash', 'Aamir', 'Abhay', 'Abhijeet', 'Abhinav', 'Abhishek', 'Aditya', 'Akhil', 'Akshay', 'Aman', 'Amit', 'Anand', 'Anil', 'Ankit', 'Anuj', 'Anup', 'Apoorv', 'Arun', 'Arvind', 'Ashish', 'Ashok', 'Atul', 'Avinash', 'Ayush', 'Bharat', 'Bhaskar', 'Bhavin', 'Bhuvan', 'Chaitanya', 'Chandan', 'Chetan', 'Chirag', 'Darshan', 'Deepak', 'Dev', 'Dhananjay', 'Dharmesh', 'Dhaval', 'Dhruv', 'Dilip', 'Dinesh', 'Divyansh', 'Diya', 'Gagan', 'Ganesh', 'Gaurav', 'Gautam', 'Girish', 'Gopal', 'Govind', 'Gurmukh', 'Hans', 'Hardik', 'Hari', 'Harish', 'Harjeet', 'Harsh', 'Harshad', 'Harshal', 'Hemant', 'Himesh', 'Hitesh', 'Hrithik', 'Imran', 'Inderjeet', 'Irfan', 'Ishwar', 'Jagdish', 'Jai', 'Jatin', 'Jay', 'Jayant', 'Jayesh', 'Jeevan', 'Jignesh', 'Jitendra', 'Kailash', 'Kalyan', 'Kamal', 'Kamil', 'Karan', 'Karthik', 'Karun', 'Kaushal', 'Kavin', 'Kedar', 'Ketan', 'Kishore', 'Krishna', 'Krunal', 'Kunal', 'Lakshya', 'Lalit', 'Laxman', 'Lokesh', 'Madhav', 'Mahavir', 'Mahesh', 'Manish', 'Manjunath', 'Manohar', 'Manoj', 'Mayank', 'Mayur', 'Mehul', 'Mihir', 'Milind', 'Mitesh', 'Mohan', 'Mohit', 'Mukesh', 'Mukul', 'Murali', 'Nakul', 'Naman', 'Narayan', 'Narendra', 'Naresh', 'Navin', 'Nayan', 'Neeraj', 'Nikhil', 'Nilesh', 'Nirav', 'Nitin', 'Nived', 'Om', 'Omkar', 'Omprakash', 'Palash', 'Pankaj', 'Parag', 'Param', 'Paras', 'Paresh', 'Parth', 'Pawan', 'Piyush', 'Prabhakar', 'Prabhat', 'Pradeep', 'Pradyumna', 'Prafull', 'Prakash', 'Pramod', 'Pranav', 'Pranay', 'Prashant', 'Prateek', 'Pratham', 'Pratik', 'Praveen', 'Prem', 'Pritam', 'Priyank', 'Puneet', 'Purushottam', 'Pushkar', 'Rahul', 'Rajat', 'Rajeev', 'Rajendra', 'Rajesh', 'Rajiv', 'Raju', 'Rakesh', 'Raman', 'Ramesh', 'Ramnik', 'Ranbir', 'Randhir', 'Ranjit', 'Rakesh', 'Ravi', 'Ravindra', 'Rishabh', 'Rishi', 'Ritesh', 'Rohan', 'Rohit', 'Roshan', 'Sachin', 'Sagar', 'Sahil', 'Samir', 'Sandeep', 'Sanjay', 'Sanjeev', 'Sanket', 'Santosh', 'Sapan', 'Sarvesh', 'Satish', 'Satya', 'Saurabh', 'Siddharth', 'Sohan', 'Somnath', 'Subhash', 'Sudhir', 'Suhas', 'Sujeev', 'Sujit', 'Sumeet', 'Sumit', 'Sunil', 'Sunny', 'Suresh', 'Surya', 'Sushant', 'Sushil', 'Swapnil', 'Tarun', 'Tejas', 'Tushar', 'Uday', 'Uddhav', 'Udit', 'Ujwal', 'Umesh', 'Upendra', 'Utkarsh', 'Vaibhav', 'Varun', 'Vasant', 'Vasudev', 'Vedant', 'Veer', 'Vicky', 'Vidyut', 'Vijay', 'Vikas', 'Vikram', 'Vimal', 'Vinay', 'Vineet', 'Vinod', 'Vipin', 'Vipul', 'Viral', 'Vishal', 'Vishnu', 'Vishwas', 'Vivek', 'Yash', 'Yashwant', 'Yatin', 'Yogesh', 'Yuvraj', 'Aadya', 'Diya', 'Saanvi', 'Ananya', 'Myra', 'Kriti', 'Aditi', 'Riya', 'Avni', 'Tanya', 'Akshara', 'Aarohi', 'Aaliya', 'Anushka', 'Ishita', 'Khushi', 'Manya', 'Navya', 'Pari', 'Prisha', 'Rachana', 'Suhani', 'Tara', 'Urvashi', 'Vanya', 'Vidya', 'Yashvi', 'Aarti', 'Anjali', 'Kavya', 'Meera', 'Neha', 'Pooja', 'Rani', 'Anika', 'Aadhya', 'Amrita', 'Gauri', 'Ishana', 'Kashvi', 'Mira', 'Nandini', 'Nisha', 'Radhika', 'Shreya', 'Sneha', 'Shruti', 'Siddhi'];
const lastNames = ['Kumar', 'Singh', 'Sharma', 'Verma', 'Gupta', 'Yadav', 'Patel', 'Reddy', 'Chauhan', 'Thakur', 'Pandey', 'Nair', 'Iyer', 'Menon', 'Rao', 'Das', 'Sen', 'Banerjee', 'Bose', 'Dutta', 'Chakraborty', 'Chatterjee', 'Roy', 'Mahajan', 'Joshi', 'Deshmukh', 'Kulkarni', 'Jadhav', 'Shinde', 'Pawar', 'Chavan', 'Kale', 'Gaikwad', 'Kamble', 'Jain', 'Shah', 'Desai', 'Mehta', 'Parekh', 'Vyas', 'Bhatt', 'Trivedi', 'Upadhyay', 'Mishra', 'Tiwari', 'Dubey', 'Shukla', 'Singh', 'Chaudhary', 'Ahuja', 'Khatri', 'Arora', 'Bhatia', 'Malhotra', 'Sethi', 'Mehra', 'Kapoor', 'Agrawal', 'Garg', 'Goyal', 'Mittal', 'Bansal', 'Jindal', 'Singhal', 'Kansal', 'Appa', 'Babu', 'Bal', 'Kaur', 'Pillai', 'Raman', 'Sengupta', 'Venkatesh', 'Ahluwalia', 'Basu', 'Chopra', 'Dhawan', 'Gill'];

const departments = [
  { name: 'Computer Science', majors: ['Software Engineering', 'Data Science', 'Cyber Security', 'AI & ML'] },
  { name: 'Mathematics', majors: ['Applied Math', 'Calculus', 'Statistics', 'Pure Math'] },
  { name: 'Physics', majors: ['Quantum Mechanics', 'Astrophysics', 'Nuclear Physics', 'Theoretical Physics'] },
  { name: 'Engineering', majors: ['Civil', 'Mechanical', 'Electrical', 'Aerospace'] },
  { name: 'Literature', majors: ['Modern Lit', 'Classical History', 'Comparative Lit', 'Creative Writing'] },
  { name: 'Biology', majors: ['Microbiology', 'Genetics', 'Botany', 'Zoology'] },
  { name: 'Chemistry', majors: ['Organic Chem', 'Inorganic Chem', 'Biochemistry', 'Physical Chem'] },
  { name: 'History', majors: ['World History', 'Ancient History', 'Modern History'] }
];

const years = ['Freshman', 'Sophomore', 'Junior', 'Senior'];
const statuses = ['Active', 'Active', 'Active', 'Active', 'Active', 'Graduated', 'Inactive'];
const attendances = ['Present', 'Present', 'Present', 'Absent'];
const avatars = ['👩‍🎓', '👨‍🎓', '👩‍💻', '👨‍💻', '👩‍🏫', '👨‍🏫', '👩‍🔬', '👨‍🔬', '👨‍🚀', '👩‍🚀', '👷‍♂️', '👩‍🔧', '👨‍🔧', '👩‍🎨', '👨‍⚕️', '👩‍⚕️'];

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomItem(arr) {
  return arr[getRandomInt(0, arr.length - 1)];
}

const students = [];
let idCounter = 1001;

departments.forEach(dept => {
  for (let i = 0; i < 30; i++) {
    const student = {
      id: "S" + idCounter,
      name: getRandomItem(firstNames) + ' ' + getRandomItem(lastNames),
      department: dept.name,
      major: getRandomItem(dept.majors),
      year: getRandomItem(years),
      gpa: (Math.random() * (4.0 - 2.5) + 2.5).toFixed(1),
      status: getRandomItem(statuses),
      attendance: getRandomItem(attendances),
      avatar: getRandomItem(avatars)
    };
    students.push(student);
    idCounter++;
  }
});

const filePath = path.join(__dirname, 'client', 'src', 'pages', 'Students.jsx');
let content = fs.readFileSync(filePath, 'utf8');

const replacement = "const initialStudents = [\n  " + students.map(s => {
  return `{ id: '${s.id}', name: '${s.name}', department: '${s.department}', major: '${s.major}', year: '${s.year}', gpa: '${s.gpa}', status: '${s.status}', attendance: '${s.attendance}', avatar: '${s.avatar}' }`;
}).join(",\n  ") + "\n]\n\nexport default function Students(";

const prefix = content.split('const initialStudents = [')[0];
const suffix = content.split('export default function Students(')[1];

fs.writeFileSync(filePath, prefix + replacement + suffix);
console.log('Successfully updated Students.jsx');

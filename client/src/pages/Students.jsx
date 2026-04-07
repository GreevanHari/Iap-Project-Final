import React, { useState } from 'react'
import StatsCard from '../components/dashboard/StatsCard'
import { MoreHorizontal, ArrowUpDown, X, Mail, MessageSquare } from 'lucide-react'

const initialStudents = [
  { id: 'S1001', name: 'Yuvraj Bal', department: 'Computer Science', major: 'Software Engineering', year: 'Freshman', gpa: '2.9', status: 'Active', attendance: 'Present', avatar: '👨‍🚀' },
  { id: 'S1002', name: 'Anand Gupta', department: 'Computer Science', major: 'Data Science', year: 'Sophomore', gpa: '2.7', status: 'Active', attendance: 'Absent', avatar: '👨‍🔧' },
  { id: 'S1003', name: 'Imran Ahluwalia', department: 'Computer Science', major: 'AI & ML', year: 'Freshman', gpa: '3.6', status: 'Active', attendance: 'Present', avatar: '👩‍💻' },
  { id: 'S1004', name: 'Ishaan Ahluwalia', department: 'Computer Science', major: 'Data Science', year: 'Junior', gpa: '4.0', status: 'Active', attendance: 'Present', avatar: '👨‍🔧' },
  { id: 'S1005', name: 'Himesh Pandey', department: 'Computer Science', major: 'AI & ML', year: 'Freshman', gpa: '3.4', status: 'Active', attendance: 'Present', avatar: '👩‍🔬' },
  { id: 'S1006', name: 'Pritam Babu', department: 'Computer Science', major: 'Data Science', year: 'Junior', gpa: '3.2', status: 'Active', attendance: 'Present', avatar: '👩‍🏫' },
  { id: 'S1007', name: 'Parag Roy', department: 'Computer Science', major: 'Data Science', year: 'Senior', gpa: '3.9', status: 'Active', attendance: 'Present', avatar: '👨‍🏫' },
  { id: 'S1008', name: 'Anup Kulkarni', department: 'Computer Science', major: 'Data Science', year: 'Senior', gpa: '3.7', status: 'Active', attendance: 'Present', avatar: '👩‍🏫' },
  { id: 'S1009', name: 'Nived Sethi', department: 'Computer Science', major: 'Software Engineering', year: 'Freshman', gpa: '3.6', status: 'Active', attendance: 'Present', avatar: '👨‍🎓' },
  { id: 'S1010', name: 'Atul Kale', department: 'Computer Science', major: 'AI & ML', year: 'Sophomore', gpa: '2.6', status: 'Active', attendance: 'Present', avatar: '👨‍💻' },
  { id: 'S1011', name: 'Uday Trivedi', department: 'Computer Science', major: 'Cyber Security', year: 'Junior', gpa: '3.5', status: 'Active', attendance: 'Present', avatar: '👨‍🚀' },
  { id: 'S1012', name: 'Gaurav Venkatesh', department: 'Computer Science', major: 'AI & ML', year: 'Freshman', gpa: '3.3', status: 'Active', attendance: 'Present', avatar: '👩‍🔧' },
  { id: 'S1013', name: 'Irfan Patel', department: 'Computer Science', major: 'Software Engineering', year: 'Junior', gpa: '3.3', status: 'Active', attendance: 'Present', avatar: '👩‍🔧' },
  { id: 'S1014', name: 'Sudhir Gaikwad', department: 'Computer Science', major: 'AI & ML', year: 'Freshman', gpa: '3.1', status: 'Active', attendance: 'Absent', avatar: '👩‍⚕️' },
  { id: 'S1015', name: 'Varun Shinde', department: 'Computer Science', major: 'Data Science', year: 'Freshman', gpa: '3.3', status: 'Active', attendance: 'Present', avatar: '👩‍💻' },
  { id: 'S1016', name: 'Kriti Gill', department: 'Computer Science', major: 'Cyber Security', year: 'Sophomore', gpa: '2.9', status: 'Active', attendance: 'Present', avatar: '👩‍🎓' },
  { id: 'S1017', name: 'Suresh Babu', department: 'Computer Science', major: 'AI & ML', year: 'Freshman', gpa: '3.9', status: 'Active', attendance: 'Present', avatar: '👩‍🎨' },
  { id: 'S1018', name: 'Ananya Pandey', department: 'Computer Science', major: 'Software Engineering', year: 'Sophomore', gpa: '2.7', status: 'Active', attendance: 'Absent', avatar: '👨‍🔬' },
  { id: 'S1019', name: 'Sujit Jadhav', department: 'Computer Science', major: 'AI & ML', year: 'Senior', gpa: '3.1', status: 'Active', attendance: 'Absent', avatar: '👩‍🔬' },
  { id: 'S1020', name: 'Sneha Basu', department: 'Computer Science', major: 'Data Science', year: 'Junior', gpa: '2.6', status: 'Active', attendance: 'Absent', avatar: '👨‍💻' },
  { id: 'S1021', name: 'Manoj Mahajan', department: 'Computer Science', major: 'AI & ML', year: 'Senior', gpa: '3.8', status: 'Active', attendance: 'Present', avatar: '👩‍🎨' },
  { id: 'S1022', name: 'Vicky Basu', department: 'Computer Science', major: 'Software Engineering', year: 'Junior', gpa: '3.0', status: 'Active', attendance: 'Present', avatar: '👨‍🔬' },
  { id: 'S1023', name: 'Mohit Khatri', department: 'Computer Science', major: 'Software Engineering', year: 'Freshman', gpa: '3.0', status: 'Active', attendance: 'Present', avatar: '👩‍🔧' },
  { id: 'S1024', name: 'Siddhi Sethi', department: 'Computer Science', major: 'Data Science', year: 'Junior', gpa: '3.8', status: 'Active', attendance: 'Present', avatar: '👨‍🔬' },
  { id: 'S1025', name: 'Krunal Jadhav', department: 'Computer Science', major: 'Software Engineering', year: 'Sophomore', gpa: '2.5', status: 'Active', attendance: 'Absent', avatar: '👨‍🔧' },
  { id: 'S1026', name: 'Dev Garg', department: 'Computer Science', major: 'Data Science', year: 'Junior', gpa: '3.7', status: 'Active', attendance: 'Present', avatar: '👩‍🔧' },
  { id: 'S1027', name: 'Prashant Agrawal', department: 'Computer Science', major: 'Cyber Security', year: 'Sophomore', gpa: '3.4', status: 'Active', attendance: 'Present', avatar: '👩‍🏫' },
  { id: 'S1028', name: 'Anushka Bal', department: 'Computer Science', major: 'Cyber Security', year: 'Junior', gpa: '3.0', status: 'Active', attendance: 'Present', avatar: '👨‍🏫' },
  { id: 'S1029', name: 'Nilesh Appa', department: 'Computer Science', major: 'Cyber Security', year: 'Senior', gpa: '2.7', status: 'Active', attendance: 'Present', avatar: '👩‍🏫' },
  { id: 'S1030', name: 'Sarvesh Sethi', department: 'Computer Science', major: 'Cyber Security', year: 'Sophomore', gpa: '3.5', status: 'Active', attendance: 'Present', avatar: '👨‍⚕️' },
  { id: 'S1031', name: 'Dilip Gill', department: 'Mathematics', major: 'Calculus', year: 'Freshman', gpa: '3.3', status: 'Active', attendance: 'Absent', avatar: '👩‍🎨' },
  { id: 'S1032', name: 'Pranay Mittal', department: 'Mathematics', major: 'Statistics', year: 'Freshman', gpa: '3.5', status: 'Active', attendance: 'Present', avatar: '👩‍🚀' },
  { id: 'S1033', name: 'Harish Pillai', department: 'Mathematics', major: 'Calculus', year: 'Sophomore', gpa: '3.2', status: 'Active', attendance: 'Absent', avatar: '👨‍🔬' },
  { id: 'S1034', name: 'Satish Desai', department: 'Mathematics', major: 'Applied Math', year: 'Senior', gpa: '2.9', status: 'Active', attendance: 'Present', avatar: '👩‍🎓' },
  { id: 'S1035', name: 'Palash Kamble', department: 'Mathematics', major: 'Statistics', year: 'Sophomore', gpa: '2.8', status: 'Active', attendance: 'Present', avatar: '👨‍🏫' },
  { id: 'S1036', name: 'Dhruv Deshmukh', department: 'Mathematics', major: 'Applied Math', year: 'Sophomore', gpa: '4.0', status: 'Active', attendance: 'Present', avatar: '👩‍⚕️' },
  { id: 'S1037', name: 'Suhas Singh', department: 'Mathematics', major: 'Statistics', year: 'Senior', gpa: '3.3', status: 'Active', attendance: 'Absent', avatar: '👩‍🎨' },
  { id: 'S1038', name: 'Rahul Chopra', department: 'Mathematics', major: 'Calculus', year: 'Freshman', gpa: '3.9', status: 'Active', attendance: 'Absent', avatar: '👩‍🎓' },
  { id: 'S1039', name: 'Santosh Kamble', department: 'Mathematics', major: 'Statistics', year: 'Senior', gpa: '3.6', status: 'Active', attendance: 'Absent', avatar: '👨‍🏫' },
  { id: 'S1040', name: 'Irfan Venkatesh', department: 'Mathematics', major: 'Statistics', year: 'Sophomore', gpa: '2.5', status: 'Active', attendance: 'Absent', avatar: '👩‍⚕️' },
  { id: 'S1041', name: 'Harjeet Dutta', department: 'Mathematics', major: 'Calculus', year: 'Freshman', gpa: '3.1', status: 'Active', attendance: 'Present', avatar: '👨‍🎓' },
  { id: 'S1042', name: 'Aarush Kulkarni', department: 'Mathematics', major: 'Pure Math', year: 'Senior', gpa: '2.8', status: 'Active', attendance: 'Present', avatar: '👨‍🚀' },
  { id: 'S1043', name: 'Jayesh Pillai', department: 'Mathematics', major: 'Statistics', year: 'Senior', gpa: '2.7', status: 'Active', attendance: 'Present', avatar: '👨‍🔧' },
  { id: 'S1044', name: 'Swapnil Mittal', department: 'Mathematics', major: 'Statistics', year: 'Senior', gpa: '3.2', status: 'Active', attendance: 'Present', avatar: '👨‍🎓' },
  { id: 'S1045', name: 'Ayaan Parekh', department: 'Mathematics', major: 'Pure Math', year: 'Sophomore', gpa: '2.6', status: 'Active', attendance: 'Present', avatar: '👨‍🚀' },
  { id: 'S1046', name: 'Rishabh Trivedi', department: 'Mathematics', major: 'Calculus', year: 'Senior', gpa: '3.9', status: 'Active', attendance: 'Present', avatar: '👨‍🎓' },
  { id: 'S1047', name: 'Prakash Trivedi', department: 'Mathematics', major: 'Applied Math', year: 'Senior', gpa: '3.8', status: 'Active', attendance: 'Present', avatar: '👩‍🔧' },
  { id: 'S1048', name: 'Pooja Dutta', department: 'Mathematics', major: 'Statistics', year: 'Junior', gpa: '2.6', status: 'Active', attendance: 'Absent', avatar: '👨‍🚀' },
  { id: 'S1049', name: 'Shreya Banerjee', department: 'Mathematics', major: 'Applied Math', year: 'Sophomore', gpa: '2.8', status: 'Active', attendance: 'Absent', avatar: '👨‍💻' },
  { id: 'S1050', name: 'Sneha Yadav', department: 'Mathematics', major: 'Applied Math', year: 'Freshman', gpa: '2.8', status: 'Active', attendance: 'Present', avatar: '👩‍🚀' },
  { id: 'S1051', name: 'Mayur Chavan', department: 'Mathematics', major: 'Applied Math', year: 'Sophomore', gpa: '3.4', status: 'Active', attendance: 'Present', avatar: '👩‍🎨' },
  { id: 'S1052', name: 'Jayesh Chavan', department: 'Mathematics', major: 'Calculus', year: 'Sophomore', gpa: '2.8', status: 'Active', attendance: 'Absent', avatar: '👩‍🎓' },
  { id: 'S1053', name: 'Lalit Chopra', department: 'Mathematics', major: 'Calculus', year: 'Sophomore', gpa: '3.6', status: 'Active', attendance: 'Absent', avatar: '👩‍💻' },
  { id: 'S1054', name: 'Roshan Appa', department: 'Mathematics', major: 'Applied Math', year: 'Freshman', gpa: '3.1', status: 'Active', attendance: 'Absent', avatar: '👩‍🏫' },
  { id: 'S1055', name: 'Rajat Arora', department: 'Mathematics', major: 'Applied Math', year: 'Senior', gpa: '3.0', status: 'Active', attendance: 'Absent', avatar: '👩‍🎓' },
  { id: 'S1056', name: 'Gurmukh Ahluwalia', department: 'Mathematics', major: 'Applied Math', year: 'Junior', gpa: '3.1', status: 'Active', attendance: 'Present', avatar: '👨‍💻' },
  { id: 'S1057', name: 'Jayant Pillai', department: 'Mathematics', major: 'Pure Math', year: 'Junior', gpa: '3.6', status: 'Active', attendance: 'Present', avatar: '👨‍🚀' },
  { id: 'S1058', name: 'Arjun Shukla', department: 'Mathematics', major: 'Calculus', year: 'Sophomore', gpa: '3.9', status: 'Active', attendance: 'Present', avatar: '👩‍🚀' },
  { id: 'S1059', name: 'Vidya Jindal', department: 'Mathematics', major: 'Applied Math', year: 'Freshman', gpa: '3.4', status: 'Active', attendance: 'Absent', avatar: '👩‍🔬' },
  { id: 'S1060', name: 'Kishore Parekh', department: 'Mathematics', major: 'Statistics', year: 'Senior', gpa: '3.9', status: 'Active', attendance: 'Absent', avatar: '👨‍🏫' },
  { id: 'S1061', name: 'Pari Garg', department: 'Physics', major: 'Quantum Mechanics', year: 'Junior', gpa: '3.9', status: 'Active', attendance: 'Absent', avatar: '👨‍🎓' },
  { id: 'S1062', name: 'Krishna Bhatt', department: 'Physics', major: 'Theoretical Physics', year: 'Freshman', gpa: '2.6', status: 'Active', attendance: 'Present', avatar: '👨‍🚀' },
  { id: 'S1063', name: 'Tanya Pillai', department: 'Physics', major: 'Quantum Mechanics', year: 'Sophomore', gpa: '3.3', status: 'Active', attendance: 'Present', avatar: '👩‍🎓' },
  { id: 'S1064', name: 'Jay Gaikwad', department: 'Physics', major: 'Astrophysics', year: 'Junior', gpa: '3.5', status: 'Active', attendance: 'Present', avatar: '👨‍🎓' },
  { id: 'S1065', name: 'Santosh Dhawan', department: 'Physics', major: 'Quantum Mechanics', year: 'Sophomore', gpa: '3.9', status: 'Active', attendance: 'Present', avatar: '👩‍🎨' },
  { id: 'S1066', name: 'Jayant Mahajan', department: 'Physics', major: 'Theoretical Physics', year: 'Freshman', gpa: '2.9', status: 'Active', attendance: 'Absent', avatar: '👨‍🔧' },
  { id: 'S1067', name: 'Ritesh Vyas', department: 'Physics', major: 'Astrophysics', year: 'Sophomore', gpa: '3.9', status: 'Active', attendance: 'Present', avatar: '👨‍🚀' },
  { id: 'S1068', name: 'Manohar Shah', department: 'Physics', major: 'Theoretical Physics', year: 'Sophomore', gpa: '3.4', status: 'Active', attendance: 'Present', avatar: '👨‍🔬' },
  { id: 'S1069', name: 'Dinesh Bose', department: 'Physics', major: 'Quantum Mechanics', year: 'Senior', gpa: '4.0', status: 'Active', attendance: 'Present', avatar: '👷‍♂️' },
  { id: 'S1070', name: 'Vishwas Kansal', department: 'Physics', major: 'Quantum Mechanics', year: 'Sophomore', gpa: '2.8', status: 'Active', attendance: 'Present', avatar: '👨‍💻' },
  { id: 'S1071', name: 'Sahil Appa', department: 'Physics', major: 'Astrophysics', year: 'Sophomore', gpa: '2.6', status: 'Active', attendance: 'Present', avatar: '👩‍🔬' },
  { id: 'S1072', name: 'Karthik Mittal', department: 'Physics', major: 'Astrophysics', year: 'Senior', gpa: '2.9', status: 'Active', attendance: 'Present', avatar: '👩‍💻' },
  { id: 'S1073', name: 'Rachana Bose', department: 'Physics', major: 'Nuclear Physics', year: 'Freshman', gpa: '3.9', status: 'Active', attendance: 'Absent', avatar: '👷‍♂️' },
  { id: 'S1074', name: 'Advik Garg', department: 'Physics', major: 'Astrophysics', year: 'Sophomore', gpa: '2.7', status: 'Active', attendance: 'Present', avatar: '👨‍💻' },
  { id: 'S1075', name: 'Yashwant Chauhan', department: 'Physics', major: 'Astrophysics', year: 'Sophomore', gpa: '3.2', status: 'Active', attendance: 'Present', avatar: '👨‍🔧' },
  { id: 'S1076', name: 'Dinesh Mahajan', department: 'Physics', major: 'Quantum Mechanics', year: 'Junior', gpa: '2.9', status: 'Active', attendance: 'Present', avatar: '👨‍🏫' },
  { id: 'S1077', name: 'Abhishek Reddy', department: 'Physics', major: 'Nuclear Physics', year: 'Senior', gpa: '3.1', status: 'Active', attendance: 'Absent', avatar: '👷‍♂️' },
  { id: 'S1078', name: 'Kailash Sethi', department: 'Physics', major: 'Nuclear Physics', year: 'Freshman', gpa: '3.0', status: 'Active', attendance: 'Present', avatar: '👩‍🚀' },
  { id: 'S1079', name: 'Manoj Joshi', department: 'Physics', major: 'Quantum Mechanics', year: 'Junior', gpa: '2.9', status: 'Active', attendance: 'Present', avatar: '👨‍💻' },
  { id: 'S1080', name: 'Palash Gaikwad', department: 'Physics', major: 'Astrophysics', year: 'Junior', gpa: '2.6', status: 'Active', attendance: 'Absent', avatar: '👩‍🚀' },
  { id: 'S1081', name: 'Murali Gupta', department: 'Physics', major: 'Quantum Mechanics', year: 'Junior', gpa: '3.6', status: 'Active', attendance: 'Absent', avatar: '👨‍🎓' },
  { id: 'S1082', name: 'Param Agrawal', department: 'Physics', major: 'Quantum Mechanics', year: 'Senior', gpa: '2.7', status: 'Active', attendance: 'Present', avatar: '👩‍🏫' },
  { id: 'S1083', name: 'Laxman Parekh', department: 'Physics', major: 'Quantum Mechanics', year: 'Freshman', gpa: '3.8', status: 'Active', attendance: 'Present', avatar: '👨‍🏫' },
  { id: 'S1084', name: 'Inderjeet Appa', department: 'Physics', major: 'Theoretical Physics', year: 'Junior', gpa: '3.8', status: 'Active', attendance: 'Absent', avatar: '👨‍🎓' },
  { id: 'S1085', name: 'Meera Kumar', department: 'Physics', major: 'Quantum Mechanics', year: 'Junior', gpa: '2.7', status: 'Active', attendance: 'Absent', avatar: '👨‍🏫' },
  { id: 'S1086', name: 'Lalit Singh', department: 'Physics', major: 'Theoretical Physics', year: 'Senior', gpa: '2.7', status: 'Active', attendance: 'Present', avatar: '👩‍🚀' },
  { id: 'S1087', name: 'Yuvraj Singhal', department: 'Physics', major: 'Astrophysics', year: 'Sophomore', gpa: '3.3', status: 'Active', attendance: 'Absent', avatar: '👩‍🚀' },
  { id: 'S1088', name: 'Dhananjay Arora', department: 'Physics', major: 'Nuclear Physics', year: 'Freshman', gpa: '2.8', status: 'Active', attendance: 'Present', avatar: '👨‍🎓' },
  { id: 'S1089', name: 'Ishita Das', department: 'Physics', major: 'Nuclear Physics', year: 'Senior', gpa: '3.2', status: 'Active', attendance: 'Present', avatar: '👩‍🚀' },
  { id: 'S1090', name: 'Manya Ahluwalia', department: 'Physics', major: 'Quantum Mechanics', year: 'Senior', gpa: '3.2', status: 'Active', attendance: 'Present', avatar: '👩‍🔧' },
  { id: 'S1091', name: 'Vivaan Banerjee', department: 'Engineering', major: 'Electrical', year: 'Sophomore', gpa: '2.7', status: 'Active', attendance: 'Present', avatar: '👨‍🚀' },
  { id: 'S1092', name: 'Inderjeet Yadav', department: 'Engineering', major: 'Civil', year: 'Sophomore', gpa: '3.9', status: 'Active', attendance: 'Present', avatar: '👨‍🎓' },
  { id: 'S1093', name: 'Vikram Mishra', department: 'Engineering', major: 'Aerospace', year: 'Junior', gpa: '2.6', status: 'Active', attendance: 'Present', avatar: '👩‍🔬' },
  { id: 'S1094', name: 'Bhaskar Dubey', department: 'Engineering', major: 'Aerospace', year: 'Junior', gpa: '2.6', status: 'Active', attendance: 'Present', avatar: '👨‍🎓' },
  { id: 'S1095', name: 'Sai Appa', department: 'Engineering', major: 'Civil', year: 'Junior', gpa: '3.3', status: 'Active', attendance: 'Absent', avatar: '👩‍🏫' },
  { id: 'S1096', name: 'Atul Ahluwalia', department: 'Engineering', major: 'Aerospace', year: 'Sophomore', gpa: '2.5', status: 'Active', attendance: 'Present', avatar: '👨‍⚕️' },
  { id: 'S1097', name: 'Bhuvan Rao', department: 'Engineering', major: 'Civil', year: 'Senior', gpa: '3.4', status: 'Active', attendance: 'Present', avatar: '👩‍💻' },
  { id: 'S1098', name: 'Shreya Gill', department: 'Engineering', major: 'Electrical', year: 'Junior', gpa: '3.8', status: 'Active', attendance: 'Present', avatar: '👩‍🚀' },
  { id: 'S1099', name: 'Prisha Dutta', department: 'Engineering', major: 'Civil', year: 'Junior', gpa: '3.6', status: 'Active', attendance: 'Present', avatar: '👩‍🔬' },
  { id: 'S1100', name: 'Rajiv Ahuja', department: 'Engineering', major: 'Civil', year: 'Senior', gpa: '3.2', status: 'Active', attendance: 'Present', avatar: '👨‍⚕️' },
  { id: 'S1101', name: 'Pari Yadav', department: 'Engineering', major: 'Civil', year: 'Freshman', gpa: '3.2', status: 'Active', attendance: 'Present', avatar: '👩‍🎓' },
  { id: 'S1102', name: 'Prabhakar Iyer', department: 'Engineering', major: 'Electrical', year: 'Freshman', gpa: '3.9', status: 'Active', attendance: 'Present', avatar: '👩‍🎓' },
  { id: 'S1103', name: 'Rishabh Parekh', department: 'Engineering', major: 'Mechanical', year: 'Freshman', gpa: '3.0', status: 'Active', attendance: 'Present', avatar: '👩‍🎓' },
  { id: 'S1104', name: 'Imran Goyal', department: 'Engineering', major: 'Mechanical', year: 'Freshman', gpa: '3.0', status: 'Active', attendance: 'Present', avatar: '👨‍🏫' },
  { id: 'S1105', name: 'Aamir Jain', department: 'Engineering', major: 'Aerospace', year: 'Senior', gpa: '3.8', status: 'Active', attendance: 'Present', avatar: '👨‍🔬' },
  { id: 'S1106', name: 'Neeraj Joshi', department: 'Engineering', major: 'Aerospace', year: 'Junior', gpa: '2.6', status: 'Active', attendance: 'Present', avatar: '👩‍🚀' },
  { id: 'S1107', name: 'Rohit Upadhyay', department: 'Engineering', major: 'Mechanical', year: 'Freshman', gpa: '3.0', status: 'Active', attendance: 'Absent', avatar: '👩‍🔬' },
  { id: 'S1108', name: 'Tejas Singh', department: 'Engineering', major: 'Electrical', year: 'Freshman', gpa: '3.3', status: 'Active', attendance: 'Present', avatar: '👩‍🏫' },
  { id: 'S1109', name: 'Prateek Bose', department: 'Engineering', major: 'Mechanical', year: 'Senior', gpa: '3.1', status: 'Active', attendance: 'Present', avatar: '👨‍🔧' },
  { id: 'S1110', name: 'Sanjay Shukla', department: 'Engineering', major: 'Civil', year: 'Sophomore', gpa: '3.0', status: 'Active', attendance: 'Present', avatar: '👩‍🔬' },
  { id: 'S1111', name: 'Purushottam Iyer', department: 'Engineering', major: 'Aerospace', year: 'Freshman', gpa: '3.1', status: 'Active', attendance: 'Present', avatar: '👨‍🏫' },
  { id: 'S1112', name: 'Uddhav Parekh', department: 'Engineering', major: 'Civil', year: 'Junior', gpa: '2.9', status: 'Active', attendance: 'Present', avatar: '👨‍💻' },
  { id: 'S1113', name: 'Dilip Mehta', department: 'Engineering', major: 'Civil', year: 'Senior', gpa: '2.6', status: 'Active', attendance: 'Absent', avatar: '👩‍💻' },
  { id: 'S1114', name: 'Param Bansal', department: 'Engineering', major: 'Aerospace', year: 'Senior', gpa: '3.6', status: 'Active', attendance: 'Present', avatar: '👨‍💻' },
  { id: 'S1115', name: 'Rajendra Bal', department: 'Engineering', major: 'Aerospace', year: 'Junior', gpa: '3.4', status: 'Active', attendance: 'Present', avatar: '👩‍⚕️' },
  { id: 'S1116', name: 'Vivek Upadhyay', department: 'Engineering', major: 'Aerospace', year: 'Freshman', gpa: '3.4', status: 'Active', attendance: 'Present', avatar: '👨‍⚕️' },
  { id: 'S1117', name: 'Manoj Bal', department: 'Engineering', major: 'Civil', year: 'Junior', gpa: '3.1', status: 'Active', attendance: 'Present', avatar: '👩‍🔧' },
  { id: 'S1118', name: 'Sapan Shinde', department: 'Engineering', major: 'Electrical', year: 'Freshman', gpa: '3.3', status: 'Active', attendance: 'Absent', avatar: '👩‍🔬' },
  { id: 'S1119', name: 'Harsh Jindal', department: 'Engineering', major: 'Civil', year: 'Freshman', gpa: '3.4', status: 'Active', attendance: 'Present', avatar: '👩‍🎓' },
  { id: 'S1120', name: 'Chandan Bansal', department: 'Engineering', major: 'Aerospace', year: 'Senior', gpa: '3.4', status: 'Active', attendance: 'Absent', avatar: '👨‍🎓' },
  { id: 'S1121', name: 'Kamil Chopra', department: 'Literature', major: 'Comparative Lit', year: 'Sophomore', gpa: '3.6', status: 'Active', attendance: 'Present', avatar: '👨‍🎓' },
  { id: 'S1122', name: 'Naman Dubey', department: 'Literature', major: 'Comparative Lit', year: 'Junior', gpa: '3.4', status: 'Active', attendance: 'Present', avatar: '👨‍💻' },
  { id: 'S1123', name: 'Narendra Pandey', department: 'Literature', major: 'Modern Lit', year: 'Junior', gpa: '2.5', status: 'Active', attendance: 'Present', avatar: '👩‍🔧' },
  { id: 'S1124', name: 'Aarti Sharma', department: 'Literature', major: 'Comparative Lit', year: 'Freshman', gpa: '3.6', status: 'Active', attendance: 'Absent', avatar: '👷‍♂️' },
  { id: 'S1125', name: 'Sarvesh Joshi', department: 'Literature', major: 'Classical History', year: 'Sophomore', gpa: '3.8', status: 'Active', attendance: 'Present', avatar: '👨‍🏫' },
  { id: 'S1126', name: 'Vedant Roy', department: 'Literature', major: 'Modern Lit', year: 'Freshman', gpa: '3.9', status: 'Active', attendance: 'Absent', avatar: '👨‍🔬' },
  { id: 'S1127', name: 'Neha Ahuja', department: 'Literature', major: 'Modern Lit', year: 'Freshman', gpa: '2.7', status: 'Active', attendance: 'Absent', avatar: '👩‍💻' },
  { id: 'S1128', name: 'Navin Joshi', department: 'Literature', major: 'Creative Writing', year: 'Junior', gpa: '3.5', status: 'Active', attendance: 'Present', avatar: '👩‍🎨' },
  { id: 'S1129', name: 'Amrita Dubey', department: 'Literature', major: 'Classical History', year: 'Senior', gpa: '3.0', status: 'Active', attendance: 'Present', avatar: '👩‍🏫' },
  { id: 'S1130', name: 'Parag Kaur', department: 'Literature', major: 'Comparative Lit', year: 'Senior', gpa: '2.7', status: 'Active', attendance: 'Present', avatar: '👨‍🔬' },
  { id: 'S1131', name: 'Jay Verma', department: 'Literature', major: 'Comparative Lit', year: 'Freshman', gpa: '3.7', status: 'Active', attendance: 'Present', avatar: '👨‍⚕️' },
  { id: 'S1132', name: 'Anushka Deshmukh', department: 'Literature', major: 'Creative Writing', year: 'Sophomore', gpa: '3.2', status: 'Active', attendance: 'Present', avatar: '👨‍🚀' },
  { id: 'S1133', name: 'Aditya Chavan', department: 'Literature', major: 'Classical History', year: 'Freshman', gpa: '3.6', status: 'Active', attendance: 'Absent', avatar: '👨‍🏫' },
  { id: 'S1134', name: 'Navin Das', department: 'Literature', major: 'Comparative Lit', year: 'Sophomore', gpa: '3.8', status: 'Active', attendance: 'Present', avatar: '👩‍🔬' },
  { id: 'S1135', name: 'Saurabh Khatri', department: 'Literature', major: 'Creative Writing', year: 'Freshman', gpa: '3.8', status: 'Active', attendance: 'Absent', avatar: '👩‍🔧' },
  { id: 'S1136', name: 'Amrita Sen', department: 'Literature', major: 'Modern Lit', year: 'Senior', gpa: '2.9', status: 'Active', attendance: 'Present', avatar: '👨‍🏫' },
  { id: 'S1137', name: 'Anika Deshmukh', department: 'Literature', major: 'Modern Lit', year: 'Freshman', gpa: '3.0', status: 'Active', attendance: 'Present', avatar: '👩‍⚕️' },
  { id: 'S1138', name: 'Kalyan Kamble', department: 'Literature', major: 'Modern Lit', year: 'Sophomore', gpa: '3.4', status: 'Active', attendance: 'Present', avatar: '👨‍💻' },
  { id: 'S1139', name: 'Neha Chatterjee', department: 'Literature', major: 'Comparative Lit', year: 'Freshman', gpa: '3.7', status: 'Active', attendance: 'Present', avatar: '👨‍⚕️' },
  { id: 'S1140', name: 'Sachin Dutta', department: 'Literature', major: 'Modern Lit', year: 'Junior', gpa: '3.5', status: 'Active', attendance: 'Absent', avatar: '👩‍🎨' },
  { id: 'S1141', name: 'Pratham Joshi', department: 'Literature', major: 'Modern Lit', year: 'Senior', gpa: '3.7', status: 'Active', attendance: 'Absent', avatar: '👨‍🚀' },
  { id: 'S1142', name: 'Jeevan Dubey', department: 'Literature', major: 'Classical History', year: 'Junior', gpa: '3.0', status: 'Active', attendance: 'Present', avatar: '👩‍🎓' },
  { id: 'S1143', name: 'Mihir Das', department: 'Literature', major: 'Classical History', year: 'Junior', gpa: '3.2', status: 'Active', attendance: 'Present', avatar: '👩‍🎨' },
  { id: 'S1144', name: 'Dhruv Dhawan', department: 'Literature', major: 'Modern Lit', year: 'Freshman', gpa: '3.6', status: 'Active', attendance: 'Absent', avatar: '👩‍🔧' },
  { id: 'S1145', name: 'Divyansh Roy', department: 'Literature', major: 'Classical History', year: 'Junior', gpa: '3.0', status: 'Active', attendance: 'Present', avatar: '👩‍🏫' },
  { id: 'S1146', name: 'Suhas Chatterjee', department: 'Literature', major: 'Creative Writing', year: 'Sophomore', gpa: '4.0', status: 'Active', attendance: 'Present', avatar: '👩‍⚕️' },
  { id: 'S1147', name: 'Sanket Jain', department: 'Literature', major: 'Creative Writing', year: 'Junior', gpa: '4.0', status: 'Active', attendance: 'Present', avatar: '👨‍⚕️' },
  { id: 'S1148', name: 'Raman Jindal', department: 'Literature', major: 'Modern Lit', year: 'Senior', gpa: '3.2', status: 'Active', attendance: 'Present', avatar: '👩‍💻' },
  { id: 'S1149', name: 'Utkarsh Deshmukh', department: 'Literature', major: 'Modern Lit', year: 'Sophomore', gpa: '2.8', status: 'Active', attendance: 'Present', avatar: '👨‍💻' },
  { id: 'S1150', name: 'Abhay Singh', department: 'Literature', major: 'Comparative Lit', year: 'Freshman', gpa: '3.2', status: 'Active', attendance: 'Present', avatar: '👨‍🏫' },
  { id: 'S1151', name: 'Ranbir Bhatia', department: 'Biology', major: 'Zoology', year: 'Junior', gpa: '3.9', status: 'Active', attendance: 'Present', avatar: '👨‍🚀' },
  { id: 'S1152', name: 'Vaibhav Kapoor', department: 'Biology', major: 'Botany', year: 'Freshman', gpa: '3.5', status: 'Active', attendance: 'Present', avatar: '👩‍🎓' },
  { id: 'S1153', name: 'Darshan Bansal', department: 'Biology', major: 'Botany', year: 'Junior', gpa: '3.4', status: 'Active', attendance: 'Absent', avatar: '👩‍🏫' },
  { id: 'S1154', name: 'Vidya Kansal', department: 'Biology', major: 'Zoology', year: 'Freshman', gpa: '3.1', status: 'Active', attendance: 'Present', avatar: '👨‍🔧' },
  { id: 'S1155', name: 'Rajendra Kale', department: 'Biology', major: 'Genetics', year: 'Sophomore', gpa: '3.4', status: 'Active', attendance: 'Present', avatar: '👨‍🔬' },
  { id: 'S1156', name: 'Neha Venkatesh', department: 'Biology', major: 'Botany', year: 'Sophomore', gpa: '3.5', status: 'Active', attendance: 'Absent', avatar: '👷‍♂️' },
  { id: 'S1157', name: 'Mahesh Chakraborty', department: 'Biology', major: 'Genetics', year: 'Junior', gpa: '3.4', status: 'Active', attendance: 'Present', avatar: '👩‍🔧' },
  { id: 'S1158', name: 'Udit Bansal', department: 'Biology', major: 'Microbiology', year: 'Junior', gpa: '3.6', status: 'Active', attendance: 'Absent', avatar: '👨‍🚀' },
  { id: 'S1159', name: 'Dhruv Gill', department: 'Biology', major: 'Botany', year: 'Senior', gpa: '3.5', status: 'Active', attendance: 'Absent', avatar: '👩‍🎨' },
  { id: 'S1160', name: 'Suhani Gill', department: 'Biology', major: 'Genetics', year: 'Freshman', gpa: '3.5', status: 'Active', attendance: 'Present', avatar: '👩‍🏫' },
  { id: 'S1161', name: 'Siddhi Jindal', department: 'Biology', major: 'Genetics', year: 'Sophomore', gpa: '3.3', status: 'Active', attendance: 'Absent', avatar: '👩‍🔧' },
  { id: 'S1162', name: 'Sunil Venkatesh', department: 'Biology', major: 'Microbiology', year: 'Junior', gpa: '2.8', status: 'Active', attendance: 'Present', avatar: '👩‍🔬' },
  { id: 'S1163', name: 'Pooja Tiwari', department: 'Biology', major: 'Genetics', year: 'Sophomore', gpa: '3.0', status: 'Active', attendance: 'Present', avatar: '👩‍🏫' },
  { id: 'S1164', name: 'Param Venkatesh', department: 'Biology', major: 'Microbiology', year: 'Sophomore', gpa: '3.9', status: 'Active', attendance: 'Present', avatar: '👷‍♂️' },
  { id: 'S1165', name: 'Mahavir Banerjee', department: 'Biology', major: 'Zoology', year: 'Senior', gpa: '2.9', status: 'Active', attendance: 'Present', avatar: '👩‍🔧' },
  { id: 'S1166', name: 'Varun Goyal', department: 'Biology', major: 'Zoology', year: 'Sophomore', gpa: '3.1', status: 'Active', attendance: 'Present', avatar: '👨‍🏫' },
  { id: 'S1167', name: 'Om Reddy', department: 'Biology', major: 'Genetics', year: 'Sophomore', gpa: '2.7', status: 'Active', attendance: 'Absent', avatar: '👷‍♂️' },
  { id: 'S1168', name: 'Harshad Thakur', department: 'Biology', major: 'Botany', year: 'Senior', gpa: '3.4', status: 'Active', attendance: 'Present', avatar: '👨‍🎓' },
  { id: 'S1169', name: 'Aadya Nair', department: 'Biology', major: 'Botany', year: 'Sophomore', gpa: '3.0', status: 'Active', attendance: 'Present', avatar: '👨‍⚕️' },
  { id: 'S1170', name: 'Mukesh Shukla', department: 'Biology', major: 'Botany', year: 'Senior', gpa: '3.5', status: 'Active', attendance: 'Present', avatar: '👨‍🎓' },
  { id: 'S1171', name: 'Jayant Garg', department: 'Biology', major: 'Zoology', year: 'Sophomore', gpa: '2.9', status: 'Active', attendance: 'Present', avatar: '👨‍🔬' },
  { id: 'S1172', name: 'Prabhakar Appa', department: 'Biology', major: 'Botany', year: 'Senior', gpa: '3.5', status: 'Active', attendance: 'Present', avatar: '👩‍🔬' },
  { id: 'S1173', name: 'Anjali Gupta', department: 'Biology', major: 'Zoology', year: 'Sophomore', gpa: '3.3', status: 'Active', attendance: 'Absent', avatar: '👩‍⚕️' },
  { id: 'S1174', name: 'Akshara Trivedi', department: 'Biology', major: 'Microbiology', year: 'Junior', gpa: '3.5', status: 'Active', attendance: 'Absent', avatar: '👩‍🏫' },
  { id: 'S1175', name: 'Bharat Shah', department: 'Biology', major: 'Botany', year: 'Senior', gpa: '3.3', status: 'Active', attendance: 'Present', avatar: '👷‍♂️' },
  { id: 'S1176', name: 'Sumeet Pillai', department: 'Biology', major: 'Microbiology', year: 'Junior', gpa: '3.8', status: 'Active', attendance: 'Present', avatar: '👨‍⚕️' },
  { id: 'S1177', name: 'Himesh Menon', department: 'Biology', major: 'Botany', year: 'Freshman', gpa: '2.7', status: 'Active', attendance: 'Absent', avatar: '👩‍🚀' },
  { id: 'S1178', name: 'Tushar Pillai', department: 'Biology', major: 'Botany', year: 'Sophomore', gpa: '2.8', status: 'Active', attendance: 'Absent', avatar: '👩‍🎓' },
  { id: 'S1179', name: 'Arun Pillai', department: 'Biology', major: 'Microbiology', year: 'Freshman', gpa: '2.7', status: 'Active', attendance: 'Present', avatar: '👨‍🔧' },
  { id: 'S1180', name: 'Anup Appa', department: 'Biology', major: 'Botany', year: 'Senior', gpa: '3.2', status: 'Active', attendance: 'Present', avatar: '👷‍♂️' },
  { id: 'S1181', name: 'Aaliya Patel', department: 'Chemistry', major: 'Physical Chem', year: 'Junior', gpa: '3.0', status: 'Active', attendance: 'Present', avatar: '👨‍🎓' },
  { id: 'S1182', name: 'Diya Singh', department: 'Chemistry', major: 'Biochemistry', year: 'Sophomore', gpa: '2.7', status: 'Active', attendance: 'Present', avatar: '👷‍♂️' },
  { id: 'S1183', name: 'Mahavir Pandey', department: 'Chemistry', major: 'Physical Chem', year: 'Sophomore', gpa: '3.8', status: 'Active', attendance: 'Absent', avatar: '👨‍🔧' },
  { id: 'S1184', name: 'Yuvraj Bansal', department: 'Chemistry', major: 'Organic Chem', year: 'Sophomore', gpa: '3.1', status: 'Active', attendance: 'Present', avatar: '👨‍🔬' },
  { id: 'S1185', name: 'Mayank Singh', department: 'Chemistry', major: 'Inorganic Chem', year: 'Freshman', gpa: '3.3', status: 'Active', attendance: 'Present', avatar: '👨‍🎓' },
  { id: 'S1186', name: 'Kavya Singh', department: 'Chemistry', major: 'Inorganic Chem', year: 'Junior', gpa: '3.2', status: 'Active', attendance: 'Present', avatar: '👩‍🎓' },
  { id: 'S1187', name: 'Anuj Singhal', department: 'Chemistry', major: 'Physical Chem', year: 'Sophomore', gpa: '3.1', status: 'Active', attendance: 'Absent', avatar: '👨‍💻' },
  { id: 'S1188', name: 'Neeraj Dhawan', department: 'Chemistry', major: 'Physical Chem', year: 'Freshman', gpa: '3.4', status: 'Active', attendance: 'Present', avatar: '👷‍♂️' },
  { id: 'S1189', name: 'Chaitanya Vyas', department: 'Chemistry', major: 'Organic Chem', year: 'Freshman', gpa: '3.5', status: 'Active', attendance: 'Present', avatar: '👩‍🎨' },
  { id: 'S1190', name: 'Hardik Dutta', department: 'Chemistry', major: 'Organic Chem', year: 'Junior', gpa: '2.7', status: 'Active', attendance: 'Present', avatar: '👨‍💻' },
  { id: 'S1191', name: 'Aditya Jindal', department: 'Chemistry', major: 'Organic Chem', year: 'Senior', gpa: '3.3', status: 'Active', attendance: 'Present', avatar: '👩‍⚕️' },
  { id: 'S1192', name: 'Mukul Mehra', department: 'Chemistry', major: 'Biochemistry', year: 'Senior', gpa: '3.7', status: 'Active', attendance: 'Present', avatar: '👨‍🔬' },
  { id: 'S1193', name: 'Ishwar Upadhyay', department: 'Chemistry', major: 'Organic Chem', year: 'Sophomore', gpa: '3.4', status: 'Active', attendance: 'Present', avatar: '👩‍🔧' },
  { id: 'S1194', name: 'Diya Chatterjee', department: 'Chemistry', major: 'Physical Chem', year: 'Sophomore', gpa: '3.1', status: 'Active', attendance: 'Present', avatar: '👨‍💻' },
  { id: 'S1195', name: 'Vaibhav Pandey', department: 'Chemistry', major: 'Organic Chem', year: 'Freshman', gpa: '3.4', status: 'Active', attendance: 'Present', avatar: '👨‍🚀' },
  { id: 'S1196', name: 'Riya Tiwari', department: 'Chemistry', major: 'Biochemistry', year: 'Freshman', gpa: '3.8', status: 'Active', attendance: 'Present', avatar: '👩‍🎨' },
  { id: 'S1197', name: 'Mitesh Pawar', department: 'Chemistry', major: 'Inorganic Chem', year: 'Freshman', gpa: '3.5', status: 'Active', attendance: 'Present', avatar: '👨‍⚕️' },
  { id: 'S1198', name: 'Khushi Basu', department: 'Chemistry', major: 'Organic Chem', year: 'Junior', gpa: '2.5', status: 'Active', attendance: 'Present', avatar: '👩‍🎨' },
  { id: 'S1199', name: 'Ranjit Jadhav', department: 'Chemistry', major: 'Organic Chem', year: 'Senior', gpa: '3.2', status: 'Active', attendance: 'Present', avatar: '👩‍🏫' },
  { id: 'S1200', name: 'Jay Menon', department: 'Chemistry', major: 'Inorganic Chem', year: 'Sophomore', gpa: '3.6', status: 'Active', attendance: 'Present', avatar: '👩‍💻' },
  { id: 'S1201', name: 'Prabhakar Dubey', department: 'Chemistry', major: 'Inorganic Chem', year: 'Sophomore', gpa: '2.9', status: 'Active', attendance: 'Present', avatar: '👨‍🚀' },
  { id: 'S1202', name: 'Harshal Joshi', department: 'Chemistry', major: 'Organic Chem', year: 'Freshman', gpa: '2.7', status: 'Active', attendance: 'Present', avatar: '👩‍🔬' },
  { id: 'S1203', name: 'Shreya Chaudhary', department: 'Chemistry', major: 'Biochemistry', year: 'Senior', gpa: '3.0', status: 'Active', attendance: 'Absent', avatar: '👨‍🔬' },
  { id: 'S1204', name: 'Nayan Pandey', department: 'Chemistry', major: 'Organic Chem', year: 'Senior', gpa: '3.0', status: 'Active', attendance: 'Present', avatar: '👷‍♂️' },
  { id: 'S1205', name: 'Sapan Nair', department: 'Chemistry', major: 'Organic Chem', year: 'Sophomore', gpa: '3.9', status: 'Active', attendance: 'Present', avatar: '👩‍🔧' },
  { id: 'S1206', name: 'Roshan Gill', department: 'Chemistry', major: 'Biochemistry', year: 'Freshman', gpa: '2.9', status: 'Active', attendance: 'Absent', avatar: '👨‍🚀' },
  { id: 'S1207', name: 'Vidyut Bhatia', department: 'Chemistry', major: 'Biochemistry', year: 'Senior', gpa: '3.9', status: 'Active', attendance: 'Absent', avatar: '👨‍🔧' },
  { id: 'S1208', name: 'Aadya Arora', department: 'Chemistry', major: 'Biochemistry', year: 'Sophomore', gpa: '3.9', status: 'Active', attendance: 'Present', avatar: '👩‍🔬' },
  { id: 'S1209', name: 'Veer Raman', department: 'Chemistry', major: 'Biochemistry', year: 'Senior', gpa: '3.4', status: 'Active', attendance: 'Present', avatar: '👩‍🚀' },
  { id: 'S1210', name: 'Chetan Ahuja', department: 'Chemistry', major: 'Biochemistry', year: 'Freshman', gpa: '3.3', status: 'Active', attendance: 'Absent', avatar: '👷‍♂️' },
  { id: 'S1211', name: 'Neha Raman', department: 'History', major: 'Modern History', year: 'Sophomore', gpa: '2.9', status: 'Active', attendance: 'Present', avatar: '👨‍💻' },
  { id: 'S1212', name: 'Mehul Sharma', department: 'History', major: 'World History', year: 'Sophomore', gpa: '2.6', status: 'Active', attendance: 'Present', avatar: '👨‍🔬' },
  { id: 'S1213', name: 'Kunal Patel', department: 'History', major: 'Ancient History', year: 'Sophomore', gpa: '3.3', status: 'Active', attendance: 'Present', avatar: '👩‍🎓' },
  { id: 'S1214', name: 'Anushka Chatterjee', department: 'History', major: 'World History', year: 'Junior', gpa: '2.9', status: 'Active', attendance: 'Present', avatar: '👷‍♂️' },
  { id: 'S1215', name: 'Manish Kaur', department: 'History', major: 'World History', year: 'Senior', gpa: '2.5', status: 'Active', attendance: 'Present', avatar: '👩‍💻' },
  { id: 'S1216', name: 'Ishana Bal', department: 'History', major: 'Ancient History', year: 'Senior', gpa: '2.9', status: 'Active', attendance: 'Present', avatar: '👨‍🔧' },
  { id: 'S1217', name: 'Rani Chopra', department: 'History', major: 'Modern History', year: 'Sophomore', gpa: '3.2', status: 'Active', attendance: 'Present', avatar: '👩‍🏫' },
  { id: 'S1218', name: 'Milind Sharma', department: 'History', major: 'Modern History', year: 'Sophomore', gpa: '4.0', status: 'Active', attendance: 'Present', avatar: '👩‍💻' },
  { id: 'S1219', name: 'Darshan Ahuja', department: 'History', major: 'Ancient History', year: 'Sophomore', gpa: '3.5', status: 'Active', attendance: 'Present', avatar: '👩‍🔧' },
  { id: 'S1220', name: 'Nisha Ahuja', department: 'History', major: 'Ancient History', year: 'Junior', gpa: '2.8', status: 'Active', attendance: 'Present', avatar: '👩‍🎓' },
  { id: 'S1221', name: 'Arun Parekh', department: 'History', major: 'World History', year: 'Sophomore', gpa: '3.7', status: 'Active', attendance: 'Present', avatar: '👩‍⚕️' },
  { id: 'S1222', name: 'Upendra Roy', department: 'History', major: 'World History', year: 'Freshman', gpa: '3.9', status: 'Active', attendance: 'Present', avatar: '👩‍🔬' },
  { id: 'S1223', name: 'Aman Bose', department: 'History', major: 'Ancient History', year: 'Junior', gpa: '3.0', status: 'Active', attendance: 'Present', avatar: '👨‍🎓' },
  { id: 'S1224', name: 'Vipul Bal', department: 'History', major: 'Modern History', year: 'Sophomore', gpa: '3.3', status: 'Active', attendance: 'Present', avatar: '👨‍🔧' },
  { id: 'S1225', name: 'Arun Kale', department: 'History', major: 'Modern History', year: 'Freshman', gpa: '3.5', status: 'Active', attendance: 'Present', avatar: '👩‍🎓' },
  { id: 'S1226', name: 'Ishana Mehra', department: 'History', major: 'Modern History', year: 'Senior', gpa: '2.7', status: 'Active', attendance: 'Present', avatar: '👩‍🏫' },
  { id: 'S1227', name: 'Hitesh Kumar', department: 'History', major: 'Ancient History', year: 'Senior', gpa: '3.1', status: 'Active', attendance: 'Present', avatar: '👩‍⚕️' },
  { id: 'S1228', name: 'Pratik Goyal', department: 'History', major: 'World History', year: 'Freshman', gpa: '3.6', status: 'Active', attendance: 'Absent', avatar: '👨‍🔧' },
  { id: 'S1229', name: 'Sai Banerjee', department: 'History', major: 'World History', year: 'Sophomore', gpa: '3.2', status: 'Active', attendance: 'Absent', avatar: '👩‍🔧' },
  { id: 'S1230', name: 'Aaliya Shah', department: 'History', major: 'World History', year: 'Senior', gpa: '3.2', status: 'Active', attendance: 'Absent', avatar: '👨‍🎓' },
  { id: 'S1231', name: 'Meera Raman', department: 'History', major: 'Ancient History', year: 'Sophomore', gpa: '3.5', status: 'Active', attendance: 'Present', avatar: '👩‍🔧' },
  { id: 'S1232', name: 'Urvashi Trivedi', department: 'History', major: 'Modern History', year: 'Sophomore', gpa: '3.9', status: 'Active', attendance: 'Absent', avatar: '👩‍🎨' },
  { id: 'S1233', name: 'Rajeev Banerjee', department: 'History', major: 'Modern History', year: 'Senior', gpa: '3.8', status: 'Active', attendance: 'Present', avatar: '👩‍💻' },
  { id: 'S1234', name: 'Viral Kaur', department: 'History', major: 'Modern History', year: 'Sophomore', gpa: '3.1', status: 'Active', attendance: 'Present', avatar: '👨‍🎓' },
  { id: 'S1235', name: 'Prakash Kansal', department: 'History', major: 'Ancient History', year: 'Sophomore', gpa: '3.3', status: 'Active', attendance: 'Present', avatar: '👨‍🎓' },
  { id: 'S1236', name: 'Mayank Kale', department: 'History', major: 'World History', year: 'Junior', gpa: '3.3', status: 'Active', attendance: 'Present', avatar: '👨‍💻' },
  { id: 'S1237', name: 'Anil Desai', department: 'History', major: 'Ancient History', year: 'Sophomore', gpa: '3.7', status: 'Active', attendance: 'Present', avatar: '👷‍♂️' },
  { id: 'S1238', name: 'Aditya Menon', department: 'History', major: 'Ancient History', year: 'Senior', gpa: '2.6', status: 'Active', attendance: 'Present', avatar: '👨‍⚕️' },
  { id: 'S1239', name: 'Aaryan Shah', department: 'History', major: 'Modern History', year: 'Senior', gpa: '3.0', status: 'Active', attendance: 'Present', avatar: '👨‍🚀' },
  { id: 'S1240', name: 'Lalit Deshmukh', department: 'History', major: 'Ancient History', year: 'Junior', gpa: '3.7', status: 'Active', attendance: 'Absent', avatar: '👨‍🔧' }
]

export default function Students() {
  const [students, setStudents] = useState(initialStudents)
  const [sortConfig, setSortConfig] = useState(null)
  const [filterDept, setFilterDept] = useState('All')
  const [selectedPerson, setSelectedPerson] = useState(null)
  const [messageText, setMessageText] = useState('')
  const [messageSuccess, setMessageSuccess] = useState(false)

  const handleSendMessage = (e) => {
    e.preventDefault()
    setMessageSuccess(true)
    setTimeout(() => {
      setMessageSuccess(false)
      setMessageText('')
      setSelectedPerson(null)
    }, 2000)
  }

  const handleSort = (key) => {
    let direction = 'ascending'
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending'
    }

    const sorted = [...students].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'ascending' ? -1 : 1
      if (a[key] > b[key]) return direction === 'ascending' ? 1 : -1
      return 0
    })

    setStudents(sorted)
    setSortConfig({ key, direction })
  }

  const SortHeader = ({ label, sortKey }) => (
    <th
      style={{ padding: '16px 12px', fontWeight: '500', cursor: 'pointer', transition: 'color 0.2s' }}
      onClick={() => handleSort(sortKey)}
      onMouseOver={(e) => e.currentTarget.style.color = '#1e293b'}
      onMouseOut={(e) => e.currentTarget.style.color = '#64748b'}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        {label}
        <ArrowUpDown size={14} color={sortConfig?.key === sortKey ? '#4f46e5' : '#cbd5e1'} />
      </div>
    </th>
  )

  const filteredStudents = students.filter(s => filterDept === 'All' || s.department === filterDept);
  
  const avgFilteredGpa = filteredStudents.length > 0 
    ? (filteredStudents.reduce((acc, curr) => acc + parseFloat(curr.gpa), 0) / filteredStudents.length).toFixed(2)
    : '0.00';

  return (
    <div className="dashboard-content">
      {/* Dynamic Stats Row based on Department Filter */}
      <StatsCard title={filterDept === 'All' ? "Total Students" : `${filterDept} Students`} value={filteredStudents.length.toString()} trend={7} trendLabel="vs last year" icon="users" type={1} />
      <StatsCard title={filterDept === 'All' ? "Institution Avg GPA" : `${filterDept} Avg GPA`} value={avgFilteredGpa} trend={2} trendLabel="vs last year" icon="user-plus" type={2} />
      <StatsCard title="Active Enrolled" value={filteredStudents.filter(s => s.status === 'Active').length.toString()} trend={5} trendLabel="vs last year" icon="user-check" type={3} />
      <StatsCard title="Graduation Rate" value="92%" trend={1} trendLabel="vs last year" icon="briefcase" type={4} />

      {/* Main Table Area */}
      <div className="card-glass employees-list" style={{ gridColumn: 'span 12' }}>
        <div className="card-title">
          Student Directory
          <div style={{ display: 'flex', gap: '12px' }}>
            <select
               value={filterDept}
               onChange={(e) => setFilterDept(e.target.value)}
               style={{ padding: '4px 12px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text-primary)', outline: 'none' }}
            >
               <option value="All">All Departments</option>
               <option value="Computer Science">Computer Science</option>
               <option value="Mathematics">Mathematics</option>
               <option value="Physics">Physics</option>
               <option value="Engineering">Engineering</option>
               <option value="Literature">Literature</option>
               <option value="Biology">Biology</option>
               <option value="Chemistry">Chemistry</option>
               <option value="History">History</option>
            </select>
            <button style={{ background: 'none', border: 'none', color: '#4f46e5', cursor: 'pointer', fontWeight: '500' }}>Export</button>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="table" style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: '#64748b' }}>
                <SortHeader label="Student" sortKey="name" />
                <th style={{ padding: '16px 12px', fontWeight: '500' }}>ID</th>
                <th style={{ padding: '16px 12px', fontWeight: '500' }}>Department</th>
                <SortHeader label="Year" sortKey="year" />
                <SortHeader label="GPA" sortKey="gpa" />
                <th style={{ padding: '16px 12px', fontWeight: '500' }}>Status</th>
                <th style={{ padding: '16px 12px', fontWeight: '500' }}>Attendance</th>
                <th style={{ padding: '16px 12px', fontWeight: '500' }}></th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((s, i) => (
                <tr key={i} onClick={(e) => {
                    if(e.target.closest('td:last-child')) return;
                    setSelectedPerson(s)
                  }}
                  style={{ borderTop: '1px solid #f1f5f9', cursor: 'pointer', transition: 'background 0.2s' }}
                  onMouseOver={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.02)'}
                  onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#e0e7ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>
                        {s.avatar}
                      </div>
                      <span style={{ color: '#1e293b', fontWeight: '500' }}>{s.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px', color: '#64748b' }}>{s.id}</td>
                  <td style={{ padding: '12px', color: '#64748b' }}>{s.department}</td>
                  <td style={{ padding: '12px', color: '#64748b' }}>{s.year}</td>
                  <td style={{ padding: '12px', color: '#1e293b', fontWeight: '600' }}>{s.gpa}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{
                      background: s.status === 'Active' ? '#dcfce7' : '#f3f4f6',
                      color: s.status === 'Active' ? '#166534' : '#4b5563',
                      padding: '4px 10px',
                      borderRadius: '100px',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      {s.status}
                    </span>
                  </td>
                  <td style={{ padding: '12px' }}>
                     <span style={{
                      background: s.attendance === 'Present' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                      color: s.attendance === 'Present' ? '#22c55e' : '#ef4444',
                      padding: '4px 10px',
                      borderRadius: '100px',
                      fontSize: '12px',
                      fontWeight: '700'
                    }}>
                      {s.attendance}
                    </span>
                  </td>
                  <td style={{ padding: '12px', textAlign: 'right' }}>
                    <MoreHorizontal size={18} className="text-gray-400 cursor-pointer" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail & Message Modal */}
      {selectedPerson && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="card-glass" style={{ width: '450px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h3 style={{ margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#e0e7ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>{selectedPerson.avatar}</div>
                  {selectedPerson.name}
                </h3>
                <div style={{ color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Mail size={14} /> {selectedPerson.name.split(' ').join('.').toLowerCase()}@iap.edu</div>
                  <div><strong>ID Number:</strong> {selectedPerson.id}</div>
                  <div><strong>Department:</strong> {selectedPerson.department} ({selectedPerson.major})</div>
                  <div><strong>Standing:</strong> {selectedPerson.year} • {selectedPerson.gpa} GPA</div>
                </div>
              </div>
              <X size={20} style={{ cursor: 'pointer', color: 'var(--text-secondary)' }} onClick={() => { setSelectedPerson(null); setMessageSuccess(false); setMessageText(''); }} />
            </div>

            <div style={{ background: 'var(--border)', height: '1px', width: '100%' }}></div>

            {messageSuccess ? (
              <div style={{ padding: '16px', background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', borderRadius: '8px', textAlign: 'center', fontWeight: '500' }}>
                Message sent successfully to {selectedPerson.name}!
              </div>
            ) : (
              <form onSubmit={handleSendMessage} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MessageSquare size={16} /> Send Direct Message
                </div>
                <textarea 
                  required
                  rows={4}
                  placeholder="Type your message here..."
                  value={messageText}
                  onChange={e => setMessageText(e.target.value)}
                  style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text-primary)', resize: 'none', fontFamily: 'inherit' }}
                />
                <button type="submit" className="btn-outline" style={{ background: 'var(--accent)', color: 'white', border: 'none', alignSelf: 'flex-end' }}>
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  )
}

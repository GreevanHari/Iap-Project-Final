import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'
import Dashboard from './components/Dashboard'
import Home from './pages/Home'
import Students from './pages/Students'
import Courses from './pages/Courses'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import Schedule from './pages/Schedule'
import FacultyManager from './pages/FacultyManager'
import FacultyDashboard from './pages/FacultyDashboard'
import FacultyStudents from './pages/FacultyStudents'
import StudentDashboard from './pages/StudentDashboard'
import StudentCourses from './pages/StudentCourses'
import Login from './pages/Login'

const PrivateRoute = ({ children }) => {
  const isAuth = localStorage.getItem('auth') === 'true'
  return isAuth ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
            <Route index element={<Home />} />
            
            {/* Admin Routes */}
            <Route path="dashboard" element={<ProtectedRoute allowedRoles={['Admin']}><Dashboard /></ProtectedRoute>} />
            <Route path="students" element={<ProtectedRoute allowedRoles={['Admin']}><Students /></ProtectedRoute>} />
            <Route path="courses" element={<ProtectedRoute allowedRoles={['Admin']}><Courses /></ProtectedRoute>} />
            <Route path="reports" element={<ProtectedRoute allowedRoles={['Admin']}><Reports /></ProtectedRoute>} />
            <Route path="faculty" element={<ProtectedRoute allowedRoles={['Admin']}><FacultyManager /></ProtectedRoute>} />

            {/* Faculty Routes */}
            <Route path="faculty-dashboard" element={<ProtectedRoute allowedRoles={['Faculty']}><FacultyDashboard /></ProtectedRoute>} />
            <Route path="faculty-students" element={<ProtectedRoute allowedRoles={['Faculty']}><FacultyStudents /></ProtectedRoute>} />

            {/* Student Routes */}
            <Route path="student-dashboard" element={<ProtectedRoute allowedRoles={['Student']}><StudentDashboard /></ProtectedRoute>} />
            <Route path="student-courses" element={<ProtectedRoute allowedRoles={['Student']}><StudentCourses /></ProtectedRoute>} />

            {/* Shared Routes */}
            <Route path="settings" element={<Settings />} />
            <Route path="schedule" element={<ProtectedRoute allowedRoles={['Admin', 'Faculty', 'Student']}><Schedule /></ProtectedRoute>} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Home() {
  const { role } = useAuth()

  if (role === 'Admin') return <Navigate to="/dashboard" replace />
  if (role === 'Faculty') return <Navigate to="/faculty-dashboard" replace />
  if (role === 'Student') return <Navigate to="/student-dashboard" replace />

  return null
}

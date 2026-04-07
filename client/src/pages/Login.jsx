import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Hexagon } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [selectedRole, setSelectedRole] = useState('Admin')
  const { setRole, setUserName } = useAuth()
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    
    const db = {
      'satheesh kumar': { name: 'Satheesh Kumar', password: 'admin@123', role: 'Admin' },
      'mohanapriya': { name: 'MohanaPriya', password: 'faculty@123', role: 'Faculty' },
      'greevan': { name: 'Greevan', password: 'greevan@123', role: 'Student' }
    }

    const u = username.trim().toLowerCase()
    const userObj = db[u]

    if (!userObj) {
      setError('Incorrect username. User not found in system.')
      return
    }

    if (password !== userObj.password) {
      setError('Incorrect password. Please try again.')
      return
    }

    if (selectedRole !== userObj.role) {
      setError(`Access Denied: You are trying to login as ${selectedRole}, but your account role is ${userObj.role}.`)
      return
    }

    localStorage.setItem('auth', 'true')
    setUserName(userObj.name)
    setRole(selectedRole)
    navigate('/')
  }

  return (
    <div style={{ minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#eef2f6' }}>
      <div className="card-glass" style={{ width: '100%', maxWidth: '420px', padding: '40px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', textAlign: 'center' }}>
          <div style={{ width: '56px', height: '56px', background: '#4f46e5', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <Hexagon size={32} fill="white" />
          </div>
          <div>
              <h2 style={{ margin: 0, color: '#1e293b', fontSize: '24px', fontWeight: '700' }}>Welcome Back</h2>
              <p style={{ margin: '8px 0 0', color: '#64748b', fontSize: '15px' }}>Please login to your account</p>
          </div>
        </div>

        {error && (
          <div style={{ padding: '12px', background: '#fef2f2', color: '#ef4444', borderRadius: '8px', fontSize: '14px', textAlign: 'center', fontWeight: '600' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b' }}>Username</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => { setUsername(e.target.value); setError(''); }}
              style={{ padding: '14px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none', background: '#f8fafc', fontSize: '15px', color: '#1e293b' }}  
              placeholder="Enter username"
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b' }}>Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              style={{ padding: '14px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none', background: '#f8fafc', fontSize: '15px', color: '#1e293b' }}  
              placeholder="Enter password"
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b' }}>Select Role</label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              style={{ padding: '14px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none', background: '#f8fafc', fontSize: '15px', color: '#1e293b', appearance: 'none' }}
            >
              <option value="Admin">Administrator</option>
              <option value="Faculty">Faculty Member</option>
              <option value="Student">Student</option>
            </select>
          </div>

          <button type="submit" style={{ background: '#4f46e5', color: 'white', border: 'none', padding: '16px', borderRadius: '10px', fontWeight: '600', fontSize: '16px', cursor: 'pointer', marginTop: '12px', transition: 'background 0.2s' }} onMouseOver={e => e.target.style.background = '#4338ca'} onMouseOut={e => e.target.style.background = '#4f46e5'}>
            Sign In
          </button>
        </form>

      </div>
    </div>
  )
}

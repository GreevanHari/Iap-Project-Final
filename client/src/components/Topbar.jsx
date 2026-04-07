import React, { useState, useEffect } from 'react'
import { Bell, Mail, Moon, Sun, ChevronDown } from 'lucide-react'

import { NavLink } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const navItems = {
  Admin: [
    { label: 'Institution', to: '/dashboard' },
    { label: 'All Students', to: '/students' },
    { label: 'All Courses', to: '/courses' },
    { label: 'Faculty', to: '/faculty' },
    { label: 'Reports', to: '/reports' }
  ],
  Faculty: [
    { label: 'My Courses', to: '/faculty-dashboard' },
    { label: 'Student List', to: '/faculty-students' },
    { label: 'Schedule', to: '/schedule' }
  ],
  Student: [
    { label: 'My Dashboard', to: '/student-dashboard' },
    { label: 'My Courses', to: '/student-courses' },
    { label: 'Schedule', to: '/schedule' }
  ]
}

export default function Topbar() {
  const [isDark, setIsDark] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const { role, setRole, user } = useAuth()

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
  }, [isDark])

  return (
    <header className="topbar">
      <div className="greeting">
        <h1>Good morning, {user.name}</h1>
        <p>Your {role} overview is ready.</p>
      </div>

      <nav className="top-nav">
        {(navItems[role] || []).map(item => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) => `top-nav-item ${isActive ? 'active' : ''}`}
            style={{ textDecoration: 'none' }}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="top-actions">
        <div style={{ position: 'relative' }}>
          <div className="action-btn" onClick={() => setShowNotifications(!showNotifications)}>
            <Bell size={20} />
            <span style={{ position: 'absolute', top: 0, right: 0, width: 8, height: 8, background: '#ef4444', borderRadius: '50%' }}></span>
          </div>
          {showNotifications && (
            <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: '8px', width: '300px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', boxShadow: 'var(--shadow-md)', padding: '16px', zIndex: 100 }}>
              <div style={{ fontWeight: 600, marginBottom: '12px' }}>Notifications</div>
              <div style={{ fontSize: '14px', padding: '8px', borderBottom: '1px solid var(--border)' }}>CS101 has reached maximum capacity!</div>
              <div style={{ fontSize: '14px', padding: '8px', borderBottom: '1px solid var(--border)' }}>New faculty application received.</div>
              <div style={{ fontSize: '14px', padding: '8px' }}>Reminder: Department meeting at 3 PM.</div>
            </div>
          )}
        </div>
        <div className="action-btn" onClick={() => setIsDark(!isDark)}>
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginLeft: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
             <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{role} View</span>
             <span className="role-badge" style={{ marginTop: '4px' }}>{role}</span>
          </div>
          <div className="user-profile">
            <img src={user.avatar} alt="Profile" />
          </div>
        </div>
      </div>
    </header>
  )
}

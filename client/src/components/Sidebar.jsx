import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutGrid, Users, BookOpen, FileText, Settings, LogOut, Hexagon, Calendar, ClipboardList } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const roleLinks = {
  Admin: [
    { to: '/', icon: Hexagon, label: 'Home' },
    { to: '/dashboard', icon: LayoutGrid, label: 'Dashboard' },
    { to: '/students', icon: Users, label: 'Students' },
    { to: '/courses', icon: BookOpen, label: 'Courses' },
    { to: '/reports', icon: FileText, label: 'Reports' },
    { to: '/settings', icon: Settings, label: 'Settings' }
  ],
  Faculty: [
    { to: '/', icon: Hexagon, label: 'Home' },
    { to: '/faculty-dashboard', icon: LayoutGrid, label: 'Course Analytics' },
    { to: '/faculty-students', icon: Users, label: 'My Students' },
    { to: '/schedule', icon: Calendar, label: 'Schedule' },
    { to: '/settings', icon: Settings, label: 'Settings' }
  ],
  Student: [
    { to: '/', icon: Hexagon, label: 'Home' },
    { to: '/student-dashboard', icon: LayoutGrid, label: 'My Dashboard' },
    { to: '/student-courses', icon: BookOpen, label: 'My Courses' },
    { to: '/schedule', icon: Calendar, label: 'Schedule' },
    { to: '/settings', icon: Settings, label: 'Settings' }
  ]
}

export default function Sidebar() {
  const navigate = useNavigate()
  const { role } = useAuth()
  const links = roleLinks[role] || roleLinks.Admin;

  const handleLogout = () => {
    localStorage.removeItem('auth')
    navigate('/login')
  }

  return (
    <nav className="sidebar">
      <div className="sidebar-logo">
        <Hexagon size={24} fill="white" />
      </div>

      {links.slice(1).map(l => ( // Skip the first one as it was just a placeholder in my thought process, or adjust
        <NavLink
          key={l.to}
          to={l.to}
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          title={l.label}
        >
          <l.icon size={24} />
        </NavLink>
      ))}

      <div className="sidebar-footer">
        <div className="nav-item" onClick={handleLogout} title="Logout">
          <LogOut size={24} />
        </div>
      </div>
    </nav>
  )
}

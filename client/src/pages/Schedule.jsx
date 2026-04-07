import React, { useState } from 'react'
import { Calendar as CalendarIcon, Clock, Users, Filter } from 'lucide-react'

export default function Schedule() {
  const [selectedDept, setSelectedDept] = useState('All')

  const allEvents = [
    { id: 1, title: 'Faculty Meeting', time: '09:00 AM - 10:30 AM', type: 'Meeting', participants: 12, dept: 'Computer Science' },
    { id: 2, title: 'Intro to AI (CS101) Lecture', time: '11:00 AM - 12:30 PM', type: 'Class', participants: 120, dept: 'Computer Science' },
    { id: 3, title: 'Student Advising Session', time: '02:00 PM - 03:00 PM', type: 'Advising', participants: 1, dept: 'Computer Science' },
    
    { id: 4, title: 'Contemporary Literature', time: '10:00 AM - 11:30 AM', type: 'Class', participants: 45, dept: 'Literature' },
    { id: 5, title: 'Creative Writing Workshop', time: '01:00 PM - 03:00 PM', type: 'Workshop', participants: 20, dept: 'Literature' },
    
    { id: 6, title: 'Intro to Clinical Psychology', time: '09:30 AM - 11:00 AM', type: 'Class', participants: 200, dept: 'Psychology' },
    { id: 7, title: 'Behavioral Study Review', time: '01:00 PM - 02:30 PM', type: 'Meeting', participants: 5, dept: 'Psychology' },
    
    { id: 8, title: 'Modern Art History', time: '11:00 AM - 12:30 PM', type: 'Class', participants: 60, dept: 'Arts' },
    { id: 9, title: 'Studio Pottery Evaluation', time: '03:00 PM - 05:00 PM', type: 'Lab', participants: 15, dept: 'Arts' },
    
    { id: 10, title: 'Institution-wide Seminar', time: '04:00 PM - 05:30 PM', type: 'Seminar', participants: 450, dept: 'All' },
  ]

  const filteredEvents = allEvents.filter(event => 
    selectedDept === 'All' || event.dept === selectedDept || event.dept === 'All'
  ).sort((a,b) => {
      // simple string map for sorting AM/PM
      const aTime = a.time.includes('PM') && !a.time.includes('12:') ? a.time.replace('PM', 'z') : a.time
      const bTime = b.time.includes('PM') && !b.time.includes('12:') ? b.time.replace('PM', 'z') : b.time
      return aTime.localeCompare(bTime)
  })

  return (
    <div className="dashboard-content">
      <div className="card-glass" style={{ gridColumn: 'span 12' }}>
        <div className="card-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          Today's Schedule
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#f8fafc', padding: '6px 12px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                <Filter size={16} color="#64748b" />
                <select 
                    value={selectedDept} 
                    onChange={(e) => setSelectedDept(e.target.value)}
                    style={{ border: 'none', background: 'transparent', outline: 'none', color: '#1e293b', fontWeight: '500', fontSize: '14px', cursor: 'pointer' }}
                >
                    <option value="All">All Departments</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Literature">Literature</option>
                    <option value="Psychology">Psychology</option>
                    <option value="Arts">Arts</option>
                </select>
            </div>
            <button style={{ background: '#4f46e5', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }}>Add Event</button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '20px' }}>
          {filteredEvents.length === 0 ? (
              <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>No events scheduled for this department today.</div>
          ) : (
             filteredEvents.map(event => (
                <div key={event.id} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '16px 20px', background: 'white', borderRadius: '12px',
                border: '1px solid #f1f5f9', boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                transition: 'all 0.2s'
                }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '150px' }}>
                    <div style={{ color: '#1e293b', fontWeight: '600', fontSize: '15px' }}>{event.time.split(' - ')[0]}</div>
                    <div style={{ color: '#94a3b8', fontSize: '13px' }}>{event.time.split(' - ')[1]}</div>
                    </div>
                    
                    <div style={{ width: '4px', height: '40px', background: '#4f46e5', borderRadius: '4px' }}></div>
                    
                    <div>
                    <div style={{ color: '#1e293b', fontWeight: '600', fontSize: '16px', marginBottom: '4px' }}>{event.title}</div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <span style={{
                        background: '#e0e7ff', color: '#4f46e5', padding: '2px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: '600'
                        }}>{event.type}</span>
                        <span style={{ fontSize: '12px', color: '#64748b', fontWeight: '500' }}>• {event.dept}</span>
                        <span style={{
                        display: 'flex', alignItems: 'center', gap: '4px', color: '#64748b', fontSize: '13px', marginLeft: '8px'
                        }}><Users size={14}/> {event.participants}</span>
                    </div>
                    </div>
                </div>
                </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

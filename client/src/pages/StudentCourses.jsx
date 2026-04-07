import React from 'react'
import { BookOpen, Users, Clock, AlertCircle } from 'lucide-react'

const enrolledCourses = [
  { id: 'CS101', name: 'Introduction to AI', instructor: 'Dr. Arjun Mehta', credits: 4, schedule: 'Mon/Wed 10:00 AM', status: 'Enrolled', gradeProgress: 'A-' },
  { id: 'MA201', name: 'Calculus II', instructor: 'Dr. Sunita Rao', credits: 4, schedule: 'Tue/Thu 2:00 PM', status: 'Enrolled', gradeProgress: 'B+' },
  { id: 'PH301', name: 'Quantum Physics', instructor: 'Prof. Vikram Singhania', credits: 3, schedule: 'Fri 9:00 AM', status: 'Waitlisted', gradeProgress: 'N/A' },
  { id: 'BI205', name: 'Microbiology', instructor: 'Dr. Priya Iyer', credits: 4, schedule: 'Mon/Wed 2:00 PM', status: 'Enrolled', gradeProgress: 'A' },
  { id: 'HI101', name: 'Ancient History', instructor: 'Prof. Rahul Verma', credits: 3, schedule: 'Tue 10:00 AM', status: 'Enrolled', gradeProgress: 'B-' },
  { id: 'EN404', name: 'Modern Poetry', instructor: 'Dr. Kavita Desai', credits: 3, schedule: 'Thu 11:00 AM', status: 'Waitlisted', gradeProgress: 'N/A' },
]

export default function StudentCourses() {
  return (
    <div className="dashboard-content">
      <div style={{ gridColumn: 'span 12', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>My Courses</h2>
      </div>

      <div className="card-glass" style={{ gridColumn: 'span 12' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
          {enrolledCourses.map((c, i) => (
             <div key={i} style={{
                background: 'var(--surface)',
                borderRadius: '16px',
                padding: '20px',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
             }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                   <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                      <div style={{
                         width: '48px', height: '48px', borderRadius: '12px', background: 'var(--accent-light)', color: 'var(--accent)',
                         display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '18px'
                      }}>
                         {c.id.substring(0, 2)}
                      </div>
                      <div>
                         <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)' }}>{c.name}</div>
                         <div style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: '500' }}>{c.id}</div>
                      </div>
                   </div>
                   <span style={{ 
                      padding: '4px 12px', borderRadius: '99px', fontSize: '12px', fontWeight: 700,
                      background: c.status === 'Enrolled' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                      color: c.status === 'Enrolled' ? '#22c55e' : '#f59e0b'
                   }}>
                      {c.status}
                   </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '24px', padding: '12px 0', borderTop: '1px dashed var(--border)', borderBottom: '1px dashed var(--border)' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                      <Users size={16} /> {c.instructor}
                   </div>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                      <Clock size={16} /> {c.schedule}
                   </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>
                      <BookOpen size={16} style={{ color: 'var(--accent)' }}/> {c.credits} Credits
                   </div>
                   <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                      Current Grade: <span style={{ color: 'var(--success)', marginLeft: '4px' }}>{c.gradeProgress}</span>
                   </div>
                </div>
             </div>
          ))}
        </div>
      </div>
    </div>
  )
}

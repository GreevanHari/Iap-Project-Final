import React from 'react'
import { Mail, Phone, BookOpen } from 'lucide-react'

export default function Faculty() {
  const facultyList = [
    { id: 'F101', name: 'Dr. Arjun Mehta', dept: 'Computer Science', title: 'Professor', email: 'a.mehta@university.edu', courses: 2, avatar: '👨‍💻' },
    { id: 'F102', name: 'Dr. Sunita Rao', dept: 'Mathematics', title: 'Associate Professor', email: 's.rao@university.edu', courses: 3, avatar: '👩‍🏫' },
    { id: 'F103', name: 'Prof. Vikram Singhania', dept: 'Physics', title: 'Adjunct Professor', email: 'v.singhania@university.edu', courses: 1, avatar: '👨‍🔬' },
    { id: 'F104', name: 'Dr. Meera Nanda', dept: 'Literature', title: 'Professor', email: 'm.nanda@university.edu', courses: 4, avatar: '👩‍🏫' },
    { id: 'F105', name: 'Dr. Priya Iyer', dept: 'Biology', title: 'Assistant Professor', email: 'p.iyer@university.edu', courses: 2, avatar: '👩‍⚕️' },
    { id: 'F106', name: 'Dr. Sanjay Gupta', dept: 'Psychology', title: 'Professor', email: 's.gupta@university.edu', courses: 2, avatar: '👨‍⚕️' },
    { id: 'F107', name: 'Prof. Kavita Menon', dept: 'Arts', title: 'Lecturer', email: 'k.menon@university.edu', courses: 3, avatar: '👩‍🎨' },
    { id: 'F108', name: 'Dr. Rahul Verma', dept: 'History', title: 'Associate Professor', email: 'r.verma@university.edu', courses: 2, avatar: '👨‍💼' },
    { id: 'F109', name: 'Dr. Anjali Joshi', dept: 'Sociology', title: 'Professor', email: 'a.joshi@university.edu', courses: 3, avatar: '👩‍💼' },
    { id: 'F110', name: 'Prof. Suresh Nair', dept: 'Engineering', title: 'Adjunct Professor', email: 's.nair@university.edu', courses: 1, avatar: '👷‍♂️' },
  ]

  return (
    <div className="dashboard-content">
      <div className="card-glass" style={{ gridColumn: 'span 12' }}>
        <div className="card-title">
          Faculty Directory
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px', marginTop: '20px' }}>
          {facultyList.map(faculty => (
            <div key={faculty.id} style={{
              background: 'white', borderRadius: '16px', padding: '24px',
              border: '1px solid #f1f5f9', boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center', textAlign: 'center'
            }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px' }}>
                {faculty.avatar}
              </div>

              <div>
                <div style={{ fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>{faculty.name}</div>
                <div style={{ fontSize: '14px', color: '#64748b', fontWeight: '500', marginTop: '4px' }}>{faculty.title}</div>
                <div style={{ fontSize: '13px', color: '#4f46e5', fontWeight: '600', marginTop: '4px' }}>{faculty.dept}</div>
              </div>

              <div style={{ width: '100%', height: '1px', background: '#e2e8f0' }}></div>

              <div style={{ display: 'flex', justifyContent: 'space-around', width: '100%', color: '#64748b' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                  <Mail size={18} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                  <Phone size={18} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><BookOpen size={18} /> <span style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b' }}>{faculty.courses}</span></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

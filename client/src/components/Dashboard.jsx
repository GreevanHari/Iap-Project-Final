import React, { useState } from 'react'
import StatsCard from './dashboard/StatsCard'
import StudentQueries from './dashboard/StudentQueries'
import VacancyChart from './dashboard/VacancyChart'
import CountriesInsight from './dashboard/CountriesInsight'
import EmployeesTable from './dashboard/EmployeesTable'
import CurrentVacancies from './dashboard/CurrentVacancies'
import { Sparkles, ArrowRight, X, AlertCircle } from 'lucide-react'

const atRiskStudents = [
  { id: 'S104', name: 'Rahul Desai', course: 'CS101', faculty: 'Dr. Arjun Mehta', status: 'High Risk', reason: 'Low Attendance' },
  { id: 'S209', name: 'Priya Sharma', course: 'MA201', faculty: 'Dr. Sunita Rao', status: 'Medium Risk', reason: 'Failing Grades' },
  { id: 'S312', name: 'Amit Singh', course: 'PH301', faculty: 'Prof. Vikram Singhania', status: 'High Risk', reason: 'Missing Assignments' },
  { id: 'S115', name: 'Neha Gupta', course: 'CS101', faculty: 'Dr. Arjun Mehta', status: 'High Risk', reason: 'Low Attendance & Grades' },
  { id: 'S421', name: 'Vikram Joshi', course: 'LI102', faculty: 'Dr. Meera Nanda', status: 'Medium Risk', reason: 'Low Attendance' },
  { id: 'S504', name: 'Ankita Verma', course: 'CS202', faculty: 'Prof. Alan Turing', status: 'Medium Risk', reason: 'Missing Assignments' },
  { id: 'S612', name: 'Kabir Das', course: 'PH101', faculty: 'Dr. Neha Sharma', status: 'High Risk', reason: 'Failed Midterm' },
  { id: 'S189', name: 'Siddharth Rao', course: 'BI205', faculty: 'Dr. Priya Iyer', status: 'High Risk', reason: 'Low Attendance' },
  { id: 'S222', name: 'Megha Nair', course: 'CS101', faculty: 'Dr. Arjun Mehta', status: 'Medium Risk', reason: 'Borderline Grades' },
]

export default function Dashboard() {
  const [showRiskModal, setShowRiskModal] = useState(false)

  return (
    <div className="dashboard-content">
      {/* Stats Row */}
      <StatsCard title="Total students" value="12,418" trend={7} trendLabel="last year" icon="users" type={1} />
      <StatsCard title="New enrollments" value="2,121" trend={12} trendLabel="last year" icon="user-plus" type={2} />
      <StatsCard title="Graduated students" value="1,814" trend={4} trendLabel="last year" icon="user-check" type={3} />
      <StatsCard title="Admission applications" value="5,261" trend={18} trendLabel="last year" icon="briefcase" type={4} />

      {/* AI Insights Card */}
      <div className="ai-insight-card">
        <div className="ai-insight-title">
          <Sparkles size={20} /> AI Predictive Analytics
        </div>
        <div className="ai-insight-text">
          Based on recent attendance data and assignment completion rates, <strong>45 students</strong> in the CS department are at high risk of dropping out this semester. Proactive intervention is recommended.
        </div>
        <div>
          <button className="btn-outline" onClick={() => setShowRiskModal(true)} style={{ background: 'var(--accent)', color: 'white', border: 'none' }}>
            View At-Risk Students <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Middle Row */}
      <StudentQueries />
      <CountriesInsight />

      {/* Trends Row */}
      <VacancyChart />

      {/* Bottom Row */}
      <EmployeesTable />
      <CurrentVacancies />

      {/* Admin Risk Modal */}
      {showRiskModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="card-glass" style={{ background: 'var(--surface)', padding: '24px', borderRadius: '16px', width: '600px', display: 'flex', flexDirection: 'column', gap: '16px', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                 <AlertCircle color="#ef4444" size={24} />
                 <h3 style={{ margin: 0, color: 'var(--text-primary)' }}>At-Risk Students Overview</h3>
              </div>
              <X size={20} style={{ cursor: 'pointer', color: 'var(--text-secondary)' }} onClick={() => setShowRiskModal(false)} />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px', maxHeight: '400px', overflowY: 'auto', paddingRight: '8px' }}>
               {atRiskStudents.map((student, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderRadius: '12px', background: 'rgba(0,0,0,0.02)', border: '1px solid var(--border)' }}>
                     <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{student.name} ({student.id})</div>
                        <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Course: {student.course} | Faculty: {student.faculty}</div>
                     </div>
                     <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                        <span style={{ padding: '4px 10px', borderRadius: '100px', fontSize: '12px', fontWeight: '600', background: student.status === 'High Risk' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)', color: student.status === 'High Risk' ? '#ef4444' : '#f59e0b' }}>
                           {student.status}
                        </span>
                        <div style={{ fontSize: '12px', color: '#ef4444' }}>{student.reason}</div>
                     </div>
                  </div>
               ))}
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

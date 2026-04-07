import React, { useState } from 'react'
import { BookOpen, Users, TrendingUp, Sparkles, ArrowRight, Download, X, AlertCircle, MessageSquare } from 'lucide-react'
import StudentChart from '../components/StudentChart'
import StatsCard from '../components/dashboard/StatsCard'

const facultyRiskStudents = [
  { id: 'S104', name: 'Rahul Desai', grade: 'D', reason: 'Low Attendance', lastActive: '3 Days Ago' },
  { id: 'S115', name: 'Neha Gupta', grade: 'C-', reason: 'Failed Midterm', lastActive: 'Yesterday' },
  { id: 'S122', name: 'Kabir Das', grade: 'D+', reason: 'Missing Assignments', lastActive: '5 Days Ago' },
  { id: 'S210', name: 'Asha Iyer', grade: 'C', reason: 'Low Test Scores', lastActive: 'Today' },
  { id: 'S319', name: 'Rishi Kapoor', grade: 'F', reason: 'Below 50% Threshold', lastActive: '1 Week Ago' },
  { id: 'S405', name: 'Megha Nair', grade: 'C-', reason: 'Borderline Passing', lastActive: '2 Days Ago' },
  { id: 'S521', name: 'Maya Sen', grade: 'D', reason: 'No Midterm Submitted', lastActive: 'Yesterday' },
  { id: 'S109', name: 'Ankita Verma', grade: 'D-', reason: 'Low General Activity', lastActive: '6 Days Ago' },
]

export default function FacultyDashboard() {
  const [showRiskModal, setShowRiskModal] = useState(false)
  const [messageSentTo, setMessageSentTo] = useState(null)

  const handleMessage = (name) => {
    setMessageSentTo(name)
    setTimeout(() => setMessageSentTo(null), 3000)
  }

  const gradeLabels = ['A', 'B', 'C', 'D', 'F']
  const gradeData = [45, 60, 30, 10, 5]

  return (
    <div className="dashboard-content">
      <div style={{ gridColumn: 'span 12', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '-12px' }}>
        <h2 style={{ margin: 0 }}>Course Analytics Overview</h2>
        <button className="btn-outline">
          <Download size={16} /> Export Report
        </button>
      </div>

      <StatsCard title="My Active Courses" value="3" trend={0} trendLabel="vs last semester" icon="briefcase" type={1} />
      <StatsCard title="Total Enrolled Students" value="150" trend={12} trendLabel="vs last semester" icon="users" type={2} />
      <StatsCard title="Average Class Attendance" value="88%" trend={-2} trendLabel="vs last semester" icon="users" type={3} />
      <StatsCard title="Assignments Graded" value="450" trend={45} trendLabel="vs last week" icon="briefcase" type={4} />

      {/* Predictive Insights specific to Faculty */}
      <div className="ai-insight-card">
        <div className="ai-insight-title">
          <Sparkles size={20} /> At-Risk Student Prediction (Course: Psychology 101)
        </div>
        <div className="ai-insight-text">
          AI analysis of midterm results and weekly attendance indicates that <strong>8 students</strong> in Psychology 101 are at high risk of failing to meet the minimum grade requirements. We recommend scheduling office hours intervention.
        </div>
        <div>
          <button className="btn-outline" onClick={() => setShowRiskModal(true)} style={{ background: 'var(--accent)', color: 'white', border: 'none' }}>
            View & Message At-Risk Students <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div style={{ gridColumn: 'span 12', display: 'flex', gap: '24px' }}>
        <div className="card-glass" style={{ flex: 1 }}>
          <div className="card-title">Grade Distribution Prediction (End of Semester)</div>
          <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <StudentChart labels={gradeLabels} data={gradeData} label="Predicted Grades" />
          </div>
        </div>

        <div className="card-glass" style={{ flex: 1 }}>
          <div className="card-title">Upcoming Tasks & Deadlines</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
            {[
              { task: 'Grade Midterm Papers', course: 'Psychology 101', due: 'Tomorrow, 5:00 PM', priority: 'High' },
              { task: 'Submit Final Syllabus', course: 'PS202', due: 'Friday, 12:00 PM', priority: 'Medium' },
              { task: 'Hold Office Hours', course: 'General', due: 'Today, 2:00 PM', priority: 'Low' },
            ].map((t, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{t.task}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>{t.course} • {t.due}</div>
                </div>
                <div style={{ alignSelf: 'center', padding: '4px 12px', borderRadius: '99px', fontSize: '12px', fontWeight: 600, background: t.priority === 'High' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(99, 102, 241, 0.1)', color: t.priority === 'High' ? '#ef4444' : '#6366f1' }}>
                  {t.priority}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Faculty Risk Modal */}
      {showRiskModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="card-glass" style={{ background: 'var(--surface)', padding: '24px', borderRadius: '16px', width: '550px', display: 'flex', flexDirection: 'column', gap: '16px', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertCircle color="#ef4444" size={24} />
                <h3 style={{ margin: 0, color: 'var(--text-primary)' }}>Psychology 101 Intervention Needed</h3>
              </div>
              <X size={20} style={{ cursor: 'pointer', color: 'var(--text-secondary)' }} onClick={() => setShowRiskModal(false)} />
            </div>

            {messageSentTo && (
              <div style={{ padding: '10px 14px', background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', borderRadius: '8px', fontSize: '14px', fontWeight: '500' }}>
                Message successfully sent to {messageSentTo}!
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '8px', maxHeight: '400px', overflowY: 'auto', paddingRight: '12px' }}>
              {facultyRiskStudents.map((student, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderRadius: '12px', background: 'rgba(0,0,0,0.02)', border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{student.name} ({student.id})</div>
                    <div style={{ fontSize: '13px', color: '#ef4444' }}>{student.reason} | Current: {student.grade}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Last Active: {student.lastActive}</div>
                  </div>
                  <button onClick={() => handleMessage(student.name)} style={{ background: 'transparent', border: '1px solid var(--accent)', color: 'var(--accent)', paddingTop: '8px', paddingBottom: '8px', paddingLeft: '16px', paddingRight: '16px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600' }}>
                    <MessageSquare size={16} /> Message
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

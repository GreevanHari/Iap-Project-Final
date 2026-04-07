import React from 'react'
import { BookOpen, Award, Clock, FileText, Calendar } from 'lucide-react'
import StudentChart from '../components/StudentChart'
import StatsCard from '../components/dashboard/StatsCard'

export default function StudentDashboard() {
  const chartLabels = ['Assignment 1', 'Midterm', 'Assignment 2', 'Project', 'Final']
  const chartData = [85, 78, 92, 88, 95]

  return (
    <div className="dashboard-content">
      <div style={{ gridColumn: 'span 12', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '-12px' }}>
        <h2 style={{ margin: 0 }}>My Academic Snapshot</h2>
      </div>

      <StatsCard title="Current GPA" value="3.8" trend={0.2} trendLabel="vs last semester" icon="users" type={1} />
      <StatsCard title="Total Credits" value="95" trend={15} trendLabel="earned this semester" icon="briefcase" type={2} />
      <StatsCard title="Overall Attendance" value="94%" trend={2} trendLabel="vs last month" icon="users" type={3} />
      <StatsCard title="Upcoming Deadlines" value="4" trend={-1} trendLabel="vs last week" icon="briefcase" type={4} />

      <div style={{ gridColumn: 'span 8', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="card-glass">
          <div className="card-title">Grade Progression (CS101)</div>
          <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <StudentChart labels={chartLabels} data={chartData} label="Score (%)" type="line" />
          </div>
        </div>
      </div>

      <div style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="card-glass">
          <div className="card-title">Recent Grades</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
            {[
              { subject: 'Data Structures - Midterm', grade: 'A-', date: 'Oct 15' },
              { subject: 'Advanced Calculus - Quiz 3', grade: 'B+', date: 'Oct 12' },
              { subject: 'Physics Lab Report', grade: 'A', date: 'Oct 10' },
            ].map((t, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(79, 70, 229, 0.1)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                     <Award size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{t.subject}</div>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>{t.date}</div>
                  </div>
                </div>
                <div style={{ alignSelf: 'center', fontSize: '16px', fontWeight: 700, color: 'var(--success)' }}>
                  {t.grade}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

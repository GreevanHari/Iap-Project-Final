import React, { useState, useMemo } from 'react'
import { Download, ChevronUp, ChevronDown, MessageSquare } from 'lucide-react'

const initialStudents = [
  { id: 'S201', name: 'Vihaan Sharma', major: 'Sociology', grade: 'C', attendance: '71%', course: 'Psychology 101' },
  { id: 'S202', name: 'Aarav Kumar', major: 'Psychology', grade: 'B-', attendance: '76%', course: 'Psychology 101' },
  { id: 'S203', name: 'Arjun Thakur', major: 'Literature', grade: 'C', attendance: '100%', course: 'Psychology 101' },
  { id: 'S204', name: 'Aarav Patel', major: 'History', grade: 'C', attendance: '96%', course: 'Psychology 101' },
  { id: 'S205', name: 'Vihaan Patel', major: 'Literature', grade: 'C', attendance: '98%', course: 'Psychology 101' },
  { id: 'S206', name: 'Krishna Verma', major: 'Sociology', grade: 'F', attendance: '53%', course: 'Psychology 101' },
  { id: 'S207', name: 'Vihaan Patel', major: 'History', grade: 'F', attendance: '84%', course: 'Psychology 101' },
  { id: 'S208', name: 'Aditya Kumar', major: 'Literature', grade: 'A-', attendance: '47%', course: 'Psychology 101' },
  { id: 'S209', name: 'Reyaansh Chauhan', major: 'Literature', grade: 'B+', attendance: '84%', course: 'Psychology 101' },
  { id: 'S210', name: 'Aarav Kumar', major: 'Sociology', grade: 'B-', attendance: '57%', course: 'Psychology 101' },
  { id: 'S211', name: 'Sai Gupta', major: 'Literature', grade: 'C', attendance: '60%', course: 'Psychology 101' },
  { id: 'S212', name: 'Vihaan Sharma', major: 'Psychology', grade: 'B-', attendance: '50%', course: 'Psychology 101' },
  { id: 'S213', name: 'Reyaansh Sharma', major: 'Literature', grade: 'B+', attendance: '64%', course: 'Psychology 101' },
  { id: 'S214', name: 'Krishna Chauhan', major: 'Literature', grade: 'C+', attendance: '71%', course: 'Psychology 101' },
  { id: 'S215', name: 'Sai Reddy', major: 'Sociology', grade: 'C', attendance: '69%', course: 'Psychology 101' },
  { id: 'S216', name: 'Vivaan Thakur', major: 'Literature', grade: 'D', attendance: '80%', course: 'Psychology 101' },
  { id: 'S217', name: 'Reyaansh Reddy', major: 'Psychology', grade: 'B+', attendance: '74%', course: 'Psychology 101' },
  { id: 'S218', name: 'Aditya Singh', major: 'Literature', grade: 'B-', attendance: '83%', course: 'Psychology 101' },
  { id: 'S219', name: 'Reyaansh Chauhan', major: 'Psychology', grade: 'C+', attendance: '54%', course: 'Psychology 101' },
  { id: 'S220', name: 'Aarav Chauhan', major: 'Psychology', grade: 'C+', attendance: '46%', course: 'Psychology 101' },
  { id: 'S221', name: 'Reyaansh Yadav', major: 'Literature', grade: 'A', attendance: '94%', course: 'Psychology 101' },
  { id: 'S222', name: 'Vivaan Yadav', major: 'History', grade: 'B-', attendance: '63%', course: 'Psychology 101' },
  { id: 'S223', name: 'Sai Verma', major: 'Sociology', grade: 'A', attendance: '46%', course: 'Psychology 101' },
  { id: 'S224', name: 'Reyaansh Kumar', major: 'Psychology', grade: 'B-', attendance: '99%', course: 'Psychology 101' },
  { id: 'S225', name: 'Ishaan Yadav', major: 'Literature', grade: 'C+', attendance: '89%', course: 'Psychology 101' },
  { id: 'S226', name: 'Arjun Patel', major: 'Literature', grade: 'B-', attendance: '67%', course: 'Psychology 101' },
  { id: 'S227', name: 'Aditya Patel', major: 'Psychology', grade: 'B', attendance: '64%', course: 'Psychology 101' },
  { id: 'S228', name: 'Arjun Patel', major: 'History', grade: 'F', attendance: '83%', course: 'Psychology 101' },
  { id: 'S229', name: 'Aditya Sharma', major: 'Literature', grade: 'F', attendance: '56%', course: 'Psychology 101' },
  { id: 'S230', name: 'Krishna Gupta', major: 'History', grade: 'C+', attendance: '100%', course: 'Psychology 101' },
  { id: 'S231', name: 'Vivaan Thakur', major: 'Psychology', grade: 'A-', attendance: '79%', course: 'Psychology 101' },
  { id: 'S232', name: 'Arjun Reddy', major: 'History', grade: 'F', attendance: '54%', course: 'Psychology 101' },
  { id: 'S233', name: 'Aditya Kumar', major: 'History', grade: 'B', attendance: '84%', course: 'Psychology 101' },
  { id: 'S234', name: 'Aditya Patel', major: 'History', grade: 'B+', attendance: '89%', course: 'Psychology 101' },
  { id: 'S235', name: 'Aarav Chauhan', major: 'Psychology', grade: 'A-', attendance: '76%', course: 'Psychology 101' },
  { id: 'S236', name: 'Vivaan Patel', major: 'History', grade: 'C', attendance: '49%', course: 'Psychology 101' },
  { id: 'S237', name: 'Aditya Thakur', major: 'Sociology', grade: 'A-', attendance: '51%', course: 'Psychology 101' },
  { id: 'S238', name: 'Aarav Thakur', major: 'Literature', grade: 'F', attendance: '91%', course: 'Psychology 101' },
  { id: 'S239', name: 'Arjun Patel', major: 'Psychology', grade: 'D', attendance: '89%', course: 'Psychology 101' },
  { id: 'S240', name: 'Aditya Kumar', major: 'Psychology', grade: 'A-', attendance: '98%', course: 'Psychology 101' }
]

export default function FacultyStudents() {
  const [students, setStudents] = useState(initialStudents)
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'ascending' })
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(5)

  const sortedStudents = useMemo(() => {
    let sortableItems = [...students]
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'ascending' ? -1 : 1
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'ascending' ? 1 : -1
        return 0
      })
    }
    return sortableItems
  }, [students, sortConfig])

  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = sortedStudents.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(sortedStudents.length / itemsPerPage)

  const requestSort = (key) => {
    let direction = 'ascending'
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending'
    }
    setSortConfig({ key, direction })
  }

  const SortIcon = ({ column }) => {
    if (sortConfig.key !== column) return <ChevronUp size={14} style={{ opacity: 0.3 }} />
    return sortConfig.direction === 'ascending' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
  }

  return (
    <div className="dashboard-content">
      <div style={{ gridColumn: 'span 12', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>My Enrolled Students</h2>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-outline">
            <Download size={16} /> Export Grades
          </button>
        </div>
      </div>

      <div className="card-glass" style={{ gridColumn: 'span 12', padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ background: 'rgba(0,0,0,0.02)' }}>
            <tr>
              {['name', 'course', 'major', 'grade', 'attendance'].map((col) => (
                <th key={col} onClick={() => requestSort(col)} style={{ padding: '16px 24px', cursor: 'pointer', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '14px', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'capitalize' }}>
                    {col} <SortIcon column={col} />
                  </div>
                </th>
              ))}
              <th style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((s) => (
              <tr key={s.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s' }}>
                <td style={{ padding: '16px 24px', fontWeight: 600 }}>{s.name}</td>
                <td style={{ padding: '16px 24px', color: 'var(--text-secondary)' }}>{s.course}</td>
                <td style={{ padding: '16px 24px', color: 'var(--text-secondary)' }}>{s.major}</td>
                <td style={{ padding: '16px 24px', color: s.grade.includes('D') || s.grade.includes('F') ? 'var(--danger)' : 'var(--success)', fontWeight: 700 }}>{s.grade}</td>
                <td style={{ padding: '16px 24px', color: parseInt(s.attendance) < 70 ? 'var(--danger)' : 'var(--text-primary)' }}>{s.attendance}</td>
                <td style={{ padding: '16px 24px' }}>
                   <div style={{ display: 'flex', gap: '12px' }}>
                      <MessageSquare size={18} style={{ color: 'var(--accent)', cursor: 'pointer' }} title="Message Student" />
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <div style={{ padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, students.length)} of {students.length} entries
          </span>
          <div style={{ display: 'flex', gap: '8px' }}>
            {Array.from({ length: totalPages }, (_, i) => (
              <button key={i} onClick={() => setCurrentPage(i + 1)} style={{
                width: '32px', height: '32px', borderRadius: '8px', border: '1px solid var(--border)',
                background: currentPage === i + 1 ? 'var(--accent)' : 'transparent',
                color: currentPage === i + 1 ? 'white' : 'var(--text-primary)',
                cursor: 'pointer'
              }}>
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

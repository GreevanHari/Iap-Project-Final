import React from 'react'

const employees = [
    { name: 'Dr. Arjun Mehta', role: 'Computer Science', type: 'Full Time', status: 'Active' },
    { name: 'Dr. Sunita Rao', role: 'Mathematics', type: 'Part Time', status: 'On Leave' },
    { name: 'Prof. Vikram Singhania', role: 'Physics', type: 'Full Time', status: 'Active' },
    { name: 'Neha Kapoor', role: 'Administration', type: 'Contract', status: 'Active' },
    { name: 'Dr. Priya Iyer', role: 'Biology', type: 'Full Time', status: 'Active' },
    { name: 'Dr. Sanjay Gupta', role: 'Psychology', type: 'Full Time', status: 'Active' },
    { name: 'Prof. Kavita Menon', role: 'Arts', type: 'Part Time', status: 'Active' },
    { name: 'Dr. Rahul Verma', role: 'History', type: 'Full Time', status: 'On Leave' },
    { name: 'Rahul Desai', role: 'Administration', type: 'Full Time', status: 'Active' },
    { name: 'Anjali Joshi', role: 'Sociology', type: 'Contract', status: 'Active' },
]

export default function EmployeesTable() {
    return (
        <div className="card-glass employees-list">
            <div className="card-title" style={{ marginBottom: '16px' }}>
                Faculty & Staff Leave Section
                <button style={{
                    background: 'none',
                    border: 'none',
                    color: '#4f46e5',
                    cursor: 'pointer',
                    fontWeight: '500'
                }}>View all</button>
            </div>
            
            <div style={{ maxHeight: '320px', overflowY: 'auto' }}>
                <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ textAlign: 'left', color: '#64748b' }}>
                        <th style={{ padding: '12px', fontWeight: '500' }}>Name</th>
                        <th style={{ padding: '12px', fontWeight: '500' }}>Department</th>
                        <th style={{ padding: '12px', fontWeight: '500' }}>Type</th>
                        <th style={{ padding: '12px', fontWeight: '500' }}>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((e, i) => (
                        <tr key={i} style={{ borderTop: '1px solid #f1f5f9' }}>
                            <td style={{ padding: '12px', color: '#1e293b', fontWeight: '500' }}>{e.name}</td>
                            <td style={{ padding: '12px', color: '#64748b' }}>{e.role}</td>
                            <td style={{ padding: '12px', color: '#64748b' }}>{e.type}</td>
                            <td style={{ padding: '12px' }}>
                                <span style={{
                                    background: e.status === 'Active' ? '#dcfce7' : '#fff7ed',
                                    color: e.status === 'Active' ? '#166534' : '#9a3412',
                                    padding: '4px 8px',
                                    borderRadius: '100px',
                                    fontSize: '12px',
                                    fontWeight: '500'
                                }}>
                                    {e.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            </div>
        </div>
    )
}

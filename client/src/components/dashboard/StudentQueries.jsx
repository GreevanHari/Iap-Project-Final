import React, { useState } from 'react'
import { MoreHorizontal, MessageSquare, CheckCircle } from 'lucide-react'

const initialQueries = [
    { id: 1, student: 'Vikram Singh', major: 'Computer Science', query: 'Need help accessing the CS202 online repository for Assignment 3.', time: '2 hours ago', status: 'Pending' },
    { id: 2, student: 'Priya Sharma', major: 'Mathematics', query: 'Can I drop MA301 and pick it up next semester without affecting my graduation?', time: '5 hours ago', status: 'Pending' },
    { id: 3, student: 'Amit Desai', major: 'Physics', query: 'Lab equipment in Room 4B seems to be malfunctioning during my timezone.', time: '1 day ago', status: 'Pending' }
]

export default function StudentQueries() {
    const [queries, setQueries] = useState(initialQueries)

    const handleResolve = (id) => {
        setQueries(queries.filter(q => q.id !== id))
    }

    return (
        <div className="card-glass upcoming-interview">
            <div className="card-title">
                Student Queries
                <MoreHorizontal size={20} className="text-gray-400 cursor-pointer" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
                {queries.length === 0 ? (
                    <div style={{ color: 'var(--text-secondary)', fontSize: '14px', textAlign: 'center', padding: '20px 0' }}>All queries resolved!</div>
                ) : queries.map((q) => (
                    <div key={q.id} style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingBottom: '16px', borderBottom: '1px solid var(--border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent-light)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <MessageSquare size={18} />
                                </div>
                                <div>
                                    <div style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)' }}>{q.student}</div>
                                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{q.major} • {q.time}</div>
                                </div>
                            </div>
                            <button onClick={() => handleResolve(q.id)} style={{
                                display: 'flex', alignItems: 'center', gap: '6px',
                                padding: '6px 12px', borderRadius: '8px', border: '1px solid #22c55e',
                                background: 'transparent', color: '#22c55e', fontSize: '13px', fontWeight: '600',
                                cursor: 'pointer', transition: 'all 0.2s'
                            }} onMouseOver={(e) => { e.currentTarget.style.background = '#22c55e'; e.currentTarget.style.color = 'white' }} onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#22c55e' }}>
                                <CheckCircle size={14} /> Resolve
                            </button>
                        </div>
                        <div style={{ fontSize: '14px', color: 'var(--text-primary)', background: 'var(--surface)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                            "{q.query}"
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

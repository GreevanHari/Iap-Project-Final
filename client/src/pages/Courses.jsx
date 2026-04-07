import React, { useState } from 'react'
import StatsCard from '../components/dashboard/StatsCard'
import { MoreHorizontal, Users, BookOpen, X } from 'lucide-react'

const initialCourses = [
    { id: 'CS101', name: 'Introduction to AI', dept: 'Computer Science', instructor: 'Dr. Arjun Mehta', credits: 4, enrolled: 120, cap: 150, color: '#4f46e5' },
    { id: 'CS202', name: 'Data Structures', dept: 'Computer Science', instructor: 'Prof. Alan Turing', credits: 4, enrolled: 140, cap: 150, color: '#4f46e5' },
    { id: 'MA201', name: 'Calculus II', dept: 'Mathematics', instructor: 'Dr. Sunita Rao', credits: 4, enrolled: 95, cap: 100, color: '#f97316' },
    { id: 'MA301', name: 'Linear Algebra', dept: 'Mathematics', instructor: 'Prof. John Nash', credits: 3, enrolled: 60, cap: 60, color: '#f97316' },
    { id: 'PH301', name: 'Quantum Physics', dept: 'Physics', instructor: 'Prof. Vikram Singhania', credits: 3, enrolled: 45, cap: 50, color: '#000000' },
    { id: 'PH101', name: 'General Physics', dept: 'Physics', instructor: 'Dr. Neha Sharma', credits: 4, enrolled: 180, cap: 200, color: '#000000' },
    { id: 'LI102', name: 'World Literature', dept: 'Literature', instructor: 'Dr. Meera Nanda', credits: 3, enrolled: 180, cap: 200, color: '#ef4444' },
    { id: 'EN404', name: 'Modern Poetry', dept: 'Literature', instructor: 'Dr. Kavita Desai', credits: 3, enrolled: 40, cap: 45, color: '#ef4444' },
    { id: 'BI205', name: 'Microbiology', dept: 'Biology', instructor: 'Dr. Priya Iyer', credits: 4, enrolled: 80, cap: 80, color: '#10b981' },
    { id: 'BI101', name: 'Genetics', dept: 'Biology', instructor: 'Dr. Sanjay Gupta', credits: 4, enrolled: 110, cap: 120, color: '#10b981' },
    { id: 'HI101', name: 'Ancient History', dept: 'History', instructor: 'Prof. Rahul Verma', credits: 3, enrolled: 140, cap: 150, color: '#8b5cf6' },
    { id: 'HI203', name: 'World Wars', dept: 'History', instructor: 'Dr. Anjali Joshi', credits: 3, enrolled: 90, cap: 100, color: '#8b5cf6' },
]

export default function Courses() {
    const [courses, setCourses] = useState(initialCourses)
    const [filterDept, setFilterDept] = useState('All')
    const [showForm, setShowForm] = useState(false)
    const [newCourse, setNewCourse] = useState({
        id: '', name: '', dept: '', instructor: '', credits: 3, enrolled: 0, cap: 100, color: '#4f46e5'
    })

    const handleAddCourse = (e) => {
        e.preventDefault()
        const colors = ['#4f46e5', '#f97316', '#10b981', '#ef4444', '#8b5cf6', '#eab308']
        const randomColor = colors[Math.floor(Math.random() * colors.length)]
        setCourses([...courses, { ...newCourse, color: randomColor }])
        setShowForm(false)
        setNewCourse({ id: '', name: '', dept: '', instructor: '', credits: 3, enrolled: 0, cap: 100, color: '#4f46e5' })
    }
    return (
        <div className="dashboard-content">
            {/* Stats Row */}
            <StatsCard title="Total Courses" value={courses.length} trend={3} trendLabel="vs last year" icon="briefcase" type={1} />
            <StatsCard title="Active Faculty" value="215" trend={1} trendLabel="vs last year" icon="users" type={2} />
            <StatsCard title="Total Departments" value="32" trend={0} trendLabel="vs last year" icon="briefcase" type={3} />
            <StatsCard title="Avg Class Size" value="34" trend={-2} trendLabel="vs last year" icon="users" type={4} />

            {/* Main Course Catalog */}
            <div className="card-glass employees-list" style={{ gridColumn: 'span 12' }}>
                <div className="card-title">
                    Course Catalog
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <select
                           value={filterDept}
                           onChange={(e) => setFilterDept(e.target.value)}
                           style={{ padding: '6px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text-primary)', outline: 'none' }}
                        >
                           <option value="All">All Departments</option>
                           <option value="Computer Science">Computer Science</option>
                           <option value="Mathematics">Mathematics</option>
                           <option value="Physics">Physics</option>
                           <option value="Literature">Literature</option>
                           <option value="Biology">Biology</option>
                           <option value="History">History</option>
                        </select>
                        <button onClick={() => setShowForm(true)} style={{ background: '#4f46e5', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }}>Add Course</button>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px', marginTop: '20px' }}>
                    {courses.filter(c => filterDept === 'All' || c.dept === filterDept).map((c, i) => {
                        const isFull = c.enrolled >= c.cap;
                        const fillPercentage = (c.enrolled / c.cap) * 100;

                        let progressColor = '#15803d'; // dark green
                        if (fillPercentage < 25) progressColor = '#ef4444'; // red
                        else if (fillPercentage < 50) progressColor = '#facc15'; // yellow
                        else if (fillPercentage < 75) progressColor = '#4ade80'; // light green

                        return (
                            <div key={i} style={{
                                background: 'white',
                                borderRadius: '16px',
                                padding: '20px',
                                boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                                border: '1px solid #f1f5f9',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '16px'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                                        <div style={{
                                            width: '48px', height: '48px', borderRadius: '12px', background: `${c.color}15`, color: c.color,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '18px'
                                        }}>
                                            {c.dept ? c.dept.substring(0, 1).toUpperCase() : 'C'}
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>{c.name}</div>
                                            <div style={{ fontSize: '14px', color: '#64748b', fontWeight: '500' }}>{c.id} • {c.dept}</div>
                                        </div>
                                    </div>
                                    <MoreHorizontal size={20} className="text-gray-400 cursor-pointer" />
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '24px', padding: '12px 0', borderTop: '1px dashed #e2e8f0', borderBottom: '1px dashed #e2e8f0' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#475569', fontSize: '14px' }}>
                                        <Users size={16} /> {c.instructor}
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#475569', fontSize: '14px' }}>
                                        <BookOpen size={16} /> {c.credits} Credits
                                    </div>
                                </div>

                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                                        <span style={{ color: '#64748b' }}>Enrollment</span>
                                        <span style={{ color: isFull ? '#ef4444' : '#1e293b' }}>{c.enrolled} / {c.cap}</span>
                                    </div>
                                    <div style={{ height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                                        <div style={{
                                            width: `${fillPercentage}%`,
                                            background: progressColor,
                                            height: '100%',
                                            borderRadius: '4px',
                                            transition: 'width 0.3s ease, background 0.3s ease'
                                        }}></div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Add Course Modal Overlay */}
            {showForm && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div className="card-glass" style={{ background: 'white', padding: '24px', borderRadius: '16px', width: '400px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ margin: 0, color: '#1e293b' }}>Add New Course</h3>
                            <X size={20} style={{ cursor: 'pointer', color: '#64748b' }} onClick={() => setShowForm(false)} />
                        </div>
                        <form onSubmit={handleAddCourse} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <input required placeholder="Course ID (e.g. CS101)" value={newCourse.id} onChange={e => setNewCourse({ ...newCourse, id: e.target.value })} style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', background: '#f8fafc', color: '#1e293b' }} />
                            <input required placeholder="Course Name" value={newCourse.name} onChange={e => setNewCourse({ ...newCourse, name: e.target.value })} style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', background: '#f8fafc', color: '#1e293b' }} />
                            <input required placeholder="Department" value={newCourse.dept} onChange={e => setNewCourse({ ...newCourse, dept: e.target.value })} style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', background: '#f8fafc', color: '#1e293b' }} />
                            <input required placeholder="Instructor Name" value={newCourse.instructor} onChange={e => setNewCourse({ ...newCourse, instructor: e.target.value })} style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', background: '#f8fafc', color: '#1e293b' }} />
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <input required type="number" min="1" placeholder="Credits" value={newCourse.credits} onChange={e => setNewCourse({ ...newCourse, credits: parseInt(e.target.value) || 0 })} style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', background: '#f8fafc', color: '#1e293b', flex: 1 }} />
                                <input required type="number" min="1" placeholder="Capacity" value={newCourse.cap} onChange={e => setNewCourse({ ...newCourse, cap: parseInt(e.target.value) || 0 })} style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', background: '#f8fafc', color: '#1e293b', flex: 1 }} />
                            </div>
                            <button type="submit" style={{ background: '#4f46e5', color: 'white', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', marginTop: '8px', transition: 'background 0.2s' }}>
                                Save Course
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

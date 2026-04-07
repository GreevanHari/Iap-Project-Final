import React, { useState, useMemo } from 'react'
import { Trash2, Plus, Download, ChevronUp, ChevronDown, Check, X, Mail, MessageSquare } from 'lucide-react'

const initialFaculty = [
  { id: 'F101', name: 'Prof. Ishaan Das', dept: 'Arts', email: 'i.das@iap.edu', status: 'Active' },
  { id: 'F102', name: 'Prof. Shruti Kumar', dept: 'Physics', email: 's.kumar@iap.edu', status: 'Active' },
  { id: 'F103', name: 'Dr. Nandini Rao', dept: 'Arts', email: 'n.rao@iap.edu', status: 'Active' },
  { id: 'F104', name: 'Dr. Advik Rao', dept: 'Arts', email: 'a.rao@iap.edu', status: 'On Leave' },
  { id: 'F105', name: 'Dr. Ishaan Thakur', dept: 'Physics', email: 'i.thakur@iap.edu', status: 'On Leave' },
  { id: 'F106', name: 'Dr. Aditya Deshmukh', dept: 'Computer Science', email: 'a.deshmukh@iap.edu', status: 'Active' },
  { id: 'F107', name: 'Dr. Gauri Pandey', dept: 'Literature', email: 'g.pandey@iap.edu', status: 'On Leave' },
  { id: 'F108', name: 'Dr. Siddhi Gupta', dept: 'Mathematics', email: 's.gupta@iap.edu', status: 'Active' },
  { id: 'F109', name: 'Prof. Shruti Singh', dept: 'Chemistry', email: 's.singh@iap.edu', status: 'On Leave' },
  { id: 'F110', name: 'Assoc. Prof. Reyaansh Singh', dept: 'History', email: 'r.singh@iap.edu', status: 'Active' },
  { id: 'F111', name: 'Dr. Aarav Kumar', dept: 'History', email: 'a.kumar@iap.edu', status: 'Active' },
  { id: 'F112', name: 'Prof. Ishana Patel', dept: 'History', email: 'i.patel@iap.edu', status: 'Active' },
  { id: 'F113', name: 'Assoc. Prof. Mira Dutta', dept: 'Chemistry', email: 'm.dutta@iap.edu', status: 'Active' },
  { id: 'F114', name: 'Dr. Shreya Verma', dept: 'Chemistry', email: 's.verma@iap.edu', status: 'Active' },
  { id: 'F115', name: 'Prof. Kabir Gupta', dept: 'Literature', email: 'k.gupta@iap.edu', status: 'Active' },
  { id: 'F116', name: 'Dr. Ritvik Thakur', dept: 'Chemistry', email: 'r.thakur@iap.edu', status: 'Active' },
  { id: 'F117', name: 'Dr. Gauri Nair', dept: 'Biology', email: 'g.nair@iap.edu', status: 'Active' },
  { id: 'F118', name: 'Dr. Shreya Gupta', dept: 'Psychology', email: 's.gupta@iap.edu', status: 'Active' },
  { id: 'F119', name: 'Dr. Ritvik Das', dept: 'Computer Science', email: 'r.das@iap.edu', status: 'Active' },
  { id: 'F120', name: 'Assoc. Prof. Sneha Thakur', dept: 'Literature', email: 's.thakur@iap.edu', status: 'Active' },
  { id: 'F121', name: 'Prof. Mira Singh', dept: 'Computer Science', email: 'm.singh@iap.edu', status: 'Active' },
  { id: 'F122', name: 'Dr. Ritvik Joshi', dept: 'Biology', email: 'r.joshi@iap.edu', status: 'Active' },
  { id: 'F123', name: 'Assoc. Prof. Aaryan Verma', dept: 'Engineering', email: 'a.verma@iap.edu', status: 'Active' },
  { id: 'F124', name: 'Assoc. Prof. Atharv Gupta', dept: 'Computer Science', email: 'a.gupta@iap.edu', status: 'Active' },
  { id: 'F125', name: 'Dr. Mira Rao', dept: 'Psychology', email: 'm.rao@iap.edu', status: 'Active' },
  { id: 'F126', name: 'Prof. Vivaan Gupta', dept: 'Chemistry', email: 'v.gupta@iap.edu', status: 'Active' },
  { id: 'F127', name: 'Dr. Nisha Sharma', dept: 'Engineering', email: 'n.sharma@iap.edu', status: 'Active' },
  { id: 'F128', name: 'Prof. Shaurya Rao', dept: 'Literature', email: 's.rao@iap.edu', status: 'Active' },
  { id: 'F129', name: 'Dr. Aarush Pandey', dept: 'Computer Science', email: 'a.pandey@iap.edu', status: 'Active' },
  { id: 'F130', name: 'Prof. Radhika Kumar', dept: 'Mathematics', email: 'r.kumar@iap.edu', status: 'Active' },
  { id: 'F131', name: 'Assoc. Prof. Aarush Reddy', dept: 'Computer Science', email: 'a.reddy@iap.edu', status: 'On Leave' },
  { id: 'F132', name: 'Dr. Shreya Sharma', dept: 'Mathematics', email: 's.sharma@iap.edu', status: 'On Leave' },
  { id: 'F133', name: 'Dr. Kabir Menon', dept: 'Chemistry', email: 'k.menon@iap.edu', status: 'Active' },
  { id: 'F134', name: 'Dr. Advaith Thakur', dept: 'Biology', email: 'a.thakur@iap.edu', status: 'Active' },
  { id: 'F135', name: 'Dr. Vivaan Reddy', dept: 'Psychology', email: 'v.reddy@iap.edu', status: 'Active' },
  { id: 'F136', name: 'Assoc. Prof. Aarush Patel', dept: 'Arts', email: 'a.patel@iap.edu', status: 'Active' },
  { id: 'F137', name: 'Dr. Advaith Sharma', dept: 'Mathematics', email: 'a.sharma@iap.edu', status: 'Active' },
  { id: 'F138', name: 'Dr. Aarav Thakur', dept: 'Engineering', email: 'a.thakur@iap.edu', status: 'Active' },
  { id: 'F139', name: 'Dr. Aarush Reddy', dept: 'Arts', email: 'a.reddy@iap.edu', status: 'Active' },
  { id: 'F140', name: 'Dr. Dhruv Nair', dept: 'Mathematics', email: 'd.nair@iap.edu', status: 'Active' },
  { id: 'F141', name: 'Assoc. Prof. Vihaan Kumar', dept: 'Mathematics', email: 'v.kumar@iap.edu', status: 'Active' },
  { id: 'F142', name: 'Prof. Aditya Deshmukh', dept: 'Computer Science', email: 'a.deshmukh@iap.edu', status: 'Active' },
  { id: 'F143', name: 'Dr. Sneha Patel', dept: 'Literature', email: 's.patel@iap.edu', status: 'Active' },
  { id: 'F144', name: 'Prof. Shaurya Menon', dept: 'Chemistry', email: 's.menon@iap.edu', status: 'Active' },
  { id: 'F145', name: 'Assoc. Prof. Nisha Singh', dept: 'History', email: 'n.singh@iap.edu', status: 'On Leave' },
  { id: 'F146', name: 'Prof. Ishaan Rao', dept: 'Chemistry', email: 'i.rao@iap.edu', status: 'Active' },
  { id: 'F147', name: 'Assoc. Prof. Kabir Joshi', dept: 'Literature', email: 'k.joshi@iap.edu', status: 'Active' },
  { id: 'F148', name: 'Dr. Atharv Dutta', dept: 'Physics', email: 'a.dutta@iap.edu', status: 'Active' },
  { id: 'F149', name: 'Assoc. Prof. Aarush Verma', dept: 'Biology', email: 'a.verma@iap.edu', status: 'Active' },
  { id: 'F150', name: 'Dr. Ritvik Deshmukh', dept: 'Literature', email: 'r.deshmukh@iap.edu', status: 'Active' }
]

export default function FacultyManager() {
  const [faculty, setFaculty] = useState(initialFaculty)
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'ascending' })
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [selectedPerson, setSelectedPerson] = useState(null)
  const [messageText, setMessageText] = useState('')
  const [messageSuccess, setMessageSuccess] = useState(false)

  const [newFaculty, setNewFaculty] = useState({ name: '', dept: '', email: '', status: 'Active' })

  // Sorting
  const sortedFaculty = useMemo(() => {
    let sortableItems = [...faculty]
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'ascending' ? -1 : 1
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'ascending' ? 1 : -1
        return 0
      })
    }
    return sortableItems
  }, [faculty, sortConfig])

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = sortedFaculty.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(sortedFaculty.length / itemsPerPage)

  const requestSort = (key) => {
    let direction = 'ascending'
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending'
    }
    setSortConfig({ key, direction })
  }

  const handleAdd = (e) => {
    e.preventDefault()
    if (!newFaculty.name || !newFaculty.dept || !newFaculty.email) return // Mock validation
    setFaculty([...faculty, { ...newFaculty, id: `F${Date.now()}` }])
    setShowAddModal(false)
    setNewFaculty({ name: '', dept: '', email: '', status: 'Active' })
  }

  const confirmDelete = (id) => {
    setDeleteTarget(id)
    setShowDeleteModal(true)
  }

  const executeDelete = () => {
    setFaculty(faculty.filter(f => f.id !== deleteTarget))
    setShowDeleteModal(false)
    setDeleteTarget(null)
  }

  const handleSendMessage = (e) => {
    e.preventDefault()
    setMessageSuccess(true)
    setTimeout(() => {
      setMessageSuccess(false)
      setMessageText('')
      setSelectedPerson(null)
    }, 2000)
  }

  const SortIcon = ({ column }) => {
    if (sortConfig.key !== column) return <ChevronUp size={14} style={{ opacity: 0.3 }} />
    return sortConfig.direction === 'ascending' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
  }

  return (
    <div className="dashboard-content">
      <div style={{ gridColumn: 'span 12', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>Faculty Management</h2>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-outline">
            <Download size={16} /> Export CSV
          </button>
          <button className="btn-outline" style={{ background: 'var(--accent)', color: 'white', border: 'none' }} onClick={() => setShowAddModal(true)}>
            <Plus size={16} /> Add Faculty
          </button>
        </div>
      </div>

      {/* Modern Data Table */}
      <div className="card-glass" style={{ gridColumn: 'span 12', padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ background: 'rgba(0,0,0,0.02)' }}>
            <tr>
              {['name', 'dept', 'email', 'status'].map((col) => (
                <th key={col} onClick={() => requestSort(col)} style={{ padding: '16px 24px', cursor: 'pointer', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '14px', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'capitalize' }}>
                    {col} <SortIcon column={col} />
                  </div>
                </th>
              ))}
              <th style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)' }}></th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((f) => (
              <tr key={f.id} onClick={(e) => {
                  if(e.target.closest('td:last-child')) return; // ignore if clicking trash icon
                  setSelectedPerson(f)
                }} 
                style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s', cursor: 'pointer' }}
                onMouseOver={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.02)'}
                onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ padding: '16px 24px', fontWeight: 600 }}>{f.name}</td>
                <td style={{ padding: '16px 24px', color: 'var(--text-secondary)' }}>{f.dept}</td>
                <td style={{ padding: '16px 24px', color: 'var(--text-secondary)' }}>{f.email}</td>
                <td style={{ padding: '16px 24px' }}>
                  <span style={{ 
                    padding: '4px 12px', borderRadius: '99px', fontSize: '12px', fontWeight: 700,
                    background: f.status === 'Active' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                    color: f.status === 'Active' ? '#22c55e' : '#f59e0b'
                  }}>
                    {f.status}
                  </span>
                </td>
                <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                  <Trash2 size={18} style={{ color: 'var(--danger)', cursor: 'pointer' }} onClick={() => confirmDelete(f.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {/* Pagination Controls */}
        <div style={{ padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'transparent' }}>
          <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, faculty.length)} of {faculty.length} entries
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

      {/* Add Modal */}
      {showAddModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="card-glass" style={{ width: '400px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={{ margin: 0 }}>Create Faculty Profile</h3>
            <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <input required placeholder="Full Name" value={newFaculty.name} onChange={e => setNewFaculty({...newFaculty, name: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text-primary)' }} />
              <input required placeholder="Department" value={newFaculty.dept} onChange={e => setNewFaculty({...newFaculty, dept: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text-primary)' }} />
              <input required type="email" placeholder="Email Address" value={newFaculty.email} onChange={e => setNewFaculty({...newFaculty, email: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text-primary)' }} />
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
                <button type="button" onClick={() => setShowAddModal(false)} className="btn-outline">Cancel</button>
                <button type="submit" className="btn-outline" style={{ background: 'var(--accent)', color: 'white', border: 'none' }}>Save Profile</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirm Delete Modal */}
      {showDeleteModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="card-glass" style={{ width: '400px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px', textAlign: 'center' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
              <Trash2 size={32} />
            </div>
            <h3 style={{ margin: 0 }}>Remove Faculty?</h3>
            <p style={{ color: 'var(--text-secondary)', margin: 0 }}>This action will soft-delete the faculty member from the directory. Are you sure you want to proceed?</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '8px' }}>
              <button onClick={() => setShowDeleteModal(false)} className="btn-outline">Cancel</button>
              <button onClick={executeDelete} className="btn-outline" style={{ background: 'var(--danger)', color: 'white', border: 'none' }}>Yes, Remove</button>
            </div>
          </div>
        </div>
      )}
      {/* Detail & Message Modal */}
      {selectedPerson && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="card-glass" style={{ width: '450px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h3 style={{ margin: '0 0 8px 0' }}>{selectedPerson.name}</h3>
                <div style={{ color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Mail size={14} /> {selectedPerson.email}</div>
                  <div><strong>Department:</strong> {selectedPerson.dept}</div>
                  <div><strong>Status:</strong> {selectedPerson.status}</div>
                </div>
              </div>
              <X size={20} style={{ cursor: 'pointer', color: 'var(--text-secondary)' }} onClick={() => { setSelectedPerson(null); setMessageSuccess(false); setMessageText(''); }} />
            </div>

            <div style={{ background: 'var(--border)', height: '1px', width: '100%' }}></div>

            {messageSuccess ? (
              <div style={{ padding: '16px', background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', borderRadius: '8px', textAlign: 'center', fontWeight: '500' }}>
                Message sent successfully!
              </div>
            ) : (
              <form onSubmit={handleSendMessage} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MessageSquare size={16} /> Send Direct Message
                </div>
                <textarea 
                  required
                  rows={4}
                  placeholder="Type your message here..."
                  value={messageText}
                  onChange={e => setMessageText(e.target.value)}
                  style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text-primary)', resize: 'none', fontFamily: 'inherit' }}
                />
                <button type="submit" className="btn-outline" style={{ background: 'var(--accent)', color: 'white', border: 'none', alignSelf: 'flex-end' }}>
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  )
}

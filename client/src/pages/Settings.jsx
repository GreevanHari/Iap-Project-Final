import React, { useState } from 'react'
import { User, Bell, Lock, Globe, Database, HelpCircle } from 'lucide-react'

const tabs = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security & Privacy', icon: Lock },
    { id: 'preferences', label: 'Preferences', icon: Globe },
    { id: 'data', label: 'Data Management', icon: Database },
]

export default function Settings() {
    const [activeTab, setActiveTab] = useState('profile')

    return (
        <div className="dashboard-content">

            {/* Left Sidebar Menu */}
            <div className="card-glass" style={{ gridColumn: 'span 3', padding: '16px', height: 'fit-content' }}>
                <div style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '16px', paddingLeft: '12px' }}>
                    System Settings
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '8px',
                                border: 'none', background: activeTab === tab.id ? '#e0e7ff' : 'transparent',
                                color: activeTab === tab.id ? '#4f46e5' : '#64748b',
                                fontWeight: activeTab === tab.id ? '600' : '500',
                                cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s',
                                width: '100%'
                            }}
                        >
                            <tab.icon size={18} />
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div style={{ marginTop: '32px', borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
                    <button style={{
                        display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '8px',
                        border: 'none', background: 'transparent',
                        color: '#64748b', fontWeight: '500',
                        cursor: 'pointer', textAlign: 'left', width: '100%'
                    }}>
                        <HelpCircle size={18} /> Help & Support
                    </button>
                </div>
            </div>

            {/* Main Settings Panel */}
            <div className="card-glass" style={{ gridColumn: 'span 9', minHeight: '600px' }}>

                {activeTab === 'profile' && (
                    <div>
                        <div className="card-title" style={{ fontSize: '20px', borderBottom: '1px solid #e2e8f0', paddingBottom: '16px' }}>
                            Profile Information
                        </div>

                        <div style={{ display: 'flex', gap: '24px', marginTop: '24px', alignItems: 'flex-start' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&q=80"
                                    style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', border: '4px solid #f8fafc' }} alt="Avatar" />
                                <button style={{ background: '#f1f5f9', border: 'none', padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer', color: '#1e293b' }}>
                                    Change photo
                                </button>
                            </div>

                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div style={{ display: 'flex', gap: '20px' }}>
                                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                        <label style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b' }}>First Name</label>
                                        <input type="text" defaultValue="Riya" style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', background: '#f8fafc' }} />
                                    </div>
                                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                        <label style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b' }}>Last Name</label>
                                        <input type="text" defaultValue="Kapoor" style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', background: '#f8fafc' }} />
                                    </div>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                    <label style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b' }}>Email Address</label>
                                    <input type="email" defaultValue="riya.kapoor@university.edu" style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', background: '#f8fafc' }} />
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                    <label style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b' }}>Role / Title</label>
                                    <input type="text" defaultValue="Dean of Admissions" style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', background: '#f8fafc' }} />
                                </div>

                                <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                                    <button style={{ background: '#4f46e5', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>
                                        Save Changes
                                    </button>
                                    <button style={{ background: 'transparent', color: '#64748b', border: '1px solid #cbd5e1', padding: '10px 24px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab !== 'profile' && (
                    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
                        <Globe size={48} style={{ marginBottom: '16px', opacity: 0.2 }} />
                        <div style={{ fontSize: '18px', fontWeight: '500', color: '#475569' }}>{tabs.find(t => t.id === activeTab)?.label} configuration is under construction.</div>
                        <div style={{ fontSize: '14px', marginTop: '8px' }}>Please contact IT support for backend modification.</div>
                    </div>
                )}

            </div>
        </div>
    )
}

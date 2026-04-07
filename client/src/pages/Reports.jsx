import React from 'react'
import StudentChart from '../components/StudentChart'
import StatsCard from '../components/dashboard/StatsCard'
import VacancyChart from '../components/dashboard/VacancyChart'
import CountriesInsight from '../components/dashboard/CountriesInsight'
import { Download } from 'lucide-react'

export default function Reports(){
  const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const data = [1200, 1250, 1300, 1280, 1250, 1100, 1050, 1800, 2100, 2050, 2080, 2120]
  
  return (
    <div className="dashboard-content">
      <div style={{ gridColumn: 'span 12', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '-12px' }}>
        <h2 style={{ margin: 0 }}>Institution Reports</h2>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-outline">
             <Download size={16} /> Export CSV
          </button>
          <button className="btn-outline" style={{ background: 'var(--accent)', color: 'white', border: 'none' }}>
             <Download size={16} /> Export PDF
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <StatsCard title="Total Revenue" value="₹34.8 Cr" trend={12} trendLabel="vs last year" icon="briefcase" type={1} />
      <StatsCard title="Operating Costs" value="₹14.9 Cr" trend={-4} trendLabel="vs last year" icon="briefcase" type={2} />
      <StatsCard title="Grants Awarded" value="₹7.05 Cr" trend={8} trendLabel="vs last year" icon="briefcase" type={3} />
      <StatsCard title="Alumni Donations" value="₹2.65 Cr" trend={15} trendLabel="vs last year" icon="users" type={4} />

      {/* Main Charts Area */}
      <div style={{ gridColumn: 'span 8', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <VacancyChart />
          
          <div className="card-glass">
            <div className="card-title">Yearly Enrollment Growth</div>
            <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <StudentChart labels={labels} data={data} label="Enrolled Students" />
            </div>
          </div>
      </div>

      <div style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <CountriesInsight />
          
          <div className="card-glass">
            <div className="card-title">Financial Distribution</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
                {[
                  { label: 'Tuition', value: 65, color: '#4f46e5' },
                  { label: 'State Funding', value: 20, color: '#10b981' },
                  { label: 'Grants & Research', value: 10, color: '#f59e0b' },
                  { label: 'Other', value: 5, color: '#64748b' }
                ].map((item, i) => (
                    <div key={i}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                            <span style={{ color: '#1e293b' }}>{item.label}</span>
                            <span style={{ color: '#64748b' }}>{item.value}%</span>
                        </div>
                        <div style={{ height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                            <div style={{ width: `${item.value}%`, background: item.color, height: '100%', borderRadius: '4px' }}></div>
                        </div>
                    </div>
                ))}
            </div>
          </div>
      </div>
    </div>
  )
}

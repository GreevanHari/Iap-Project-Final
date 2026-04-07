import React, { useState } from 'react'
import { Line } from 'react-chartjs-2'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js'

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
)

const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: 'top',
            align: 'end',
            labels: {
                usePointStyle: true,
                pointStyle: 'circle',
                padding: 20,
                font: {
                    family: "'DM Sans', sans-serif",
                    size: 12
                }
            }
        },
        tooltip: {
            backgroundColor: '#1e293b',
            padding: 12,
            bodyFont: {
                family: "'DM Sans', sans-serif"
            },
            titleFont: {
                family: "'DM Sans', sans-serif"
            }
        }
    },
    scales: {
        y: {
            border: { dash: [4, 4] },
            grid: {
                color: '#f1f5f9',
                tickBorderDash: [4, 4]
            },
            ticks: {
                padding: 20,
                color: '#94a3b8',
                font: {
                    family: "'DM Sans', sans-serif"
                }
            }
        },
        x: {
            grid: {
                display: false
            },
            ticks: {
                padding: 20,
                color: '#94a3b8',
                font: {
                    family: "'DM Sans', sans-serif"
                }
            }
        }
    },
    interaction: {
        mode: 'index',
        intersect: false,
    },
}

const rawData = {
    '10Y': {
        labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
        apps: [3500, 4200, 5100, 4800, 6200, 7100, 7800, 8400, 9200, 10500],
        enrolls: [1500, 1800, 2500, 2200, 3100, 3800, 4200, 4800, 5500, 6200]
    },
    '5Y': {
        labels: ['2020', '2021', '2022', '2023', '2024'],
        apps: [7100, 7800, 8400, 9200, 10500],
        enrolls: [3800, 4200, 4800, 5500, 6200]
    },
    '3Y': {
        labels: ['2022', '2023', '2024'],
        apps: [8400, 9200, 10500],
        enrolls: [4800, 5500, 6200]
    }
};

export default function VacancyChart() {
    const [filter, setFilter] = useState('10Y');

    const chartData = {
        labels: rawData[filter].labels,
        datasets: [
            {
                label: 'applications',
                data: rawData[filter].apps,
                borderColor: '#4f46e5',
                backgroundColor: 'rgba(79, 70, 229, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 0,
                pointHoverRadius: 6
            },
            {
                label: 'enrollments',
                data: rawData[filter].enrolls,
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.05)',
                tension: 0.4,
                fill: true,
                pointRadius: 0,
                pointHoverRadius: 6
            },
        ],
    };

    return (
        <div className="card-glass vacancy-trends">
            <div className="card-title">
                Enrollment Trends
                <div style={{ display: 'flex', gap: '8px' }}>
                    {['3Y', '5Y', '10Y'].map(f => (
                        <button 
                            key={f}
                            onClick={() => setFilter(f)}
                            style={{
                                padding: '4px 12px',
                                borderRadius: '16px',
                                border: '1px solid var(--border)',
                                background: filter === f ? 'var(--text-primary)' : 'transparent',
                                color: filter === f ? 'var(--surface)' : 'var(--text-secondary)',
                                fontSize: '12px',
                                cursor: 'pointer',
                                fontWeight: 600,
                                transition: 'all 0.2s'
                            }}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>
            <div style={{ height: '300px' }}>
                <Line options={options} data={chartData} />
            </div>
        </div>
    )
}

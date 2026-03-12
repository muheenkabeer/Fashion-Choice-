import React from 'react';
import './AdminAnalytics.css';

const AdminAnalytics = () => {
    // Dummy Data for charts
    const barHeights = [40, 65, 45, 80, 55, 90, 75];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];

    const categories = [
        { name: 'Dresses', percentage: 70 },
        { name: 'Tops', percentage: 45 },
        { name: 'Accessories', percentage: 25 }
    ];

    return (
        <div className="admin-analytics-view fade-in">
            {/* KPI Grid */}
            <div className="analytics-kpi-grid">
                <div className="analytics-kpi-card">
                    <p className="kpi-label">Total Revenue</p>
                    <div className="kpi-value-row">
                        <h3 className="kpi-value">₹4,25,800</h3>
                        <span className="trend-positive">↑ 12%</span>
                    </div>
                </div>
                <div className="analytics-kpi-card">
                    <p className="kpi-label">Total Orders</p>
                    <div className="kpi-value-row">
                        <h3 className="kpi-value">124</h3>
                        <span className="trend-positive">↑ 8%</span>
                    </div>
                </div>
                <div className="analytics-kpi-card">
                    <p className="kpi-label">Conversion Rate</p>
                    <div className="kpi-value-row">
                        <h3 className="kpi-value">3.2%</h3>
                        <span className="trend-positive">↑ 1.1%</span>
                    </div>
                </div>
                <div className="analytics-kpi-card">
                    <p className="kpi-label">Avg Order Value</p>
                    <div className="kpi-value-row">
                        <h3 className="kpi-value">₹4,250</h3>
                        <span className="trend-neutral">- 0%</span>
                    </div>
                </div>
            </div>

            {/* Revenue Growth Bar Chart (CSS) */}
            <div className="analytics-section-card">
                <h3 className="analytics-section-title">Revenue Growth</h3>
                <div className="revenue-chart">
                    {barHeights.map((height, i) => (
                        <div key={i} className="bar-column">
                            <div className="bar-wrapper">
                                <div className="bar-fill" style={{ height: `${height}%` }}></div>
                            </div>
                            <span className="bar-label">{months[i]}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Top Categories Progress Bars */}
            <div className="analytics-section-card">
                <h3 className="analytics-section-title" style={{marginBottom: '1.5rem'}}>Top Categories</h3>
                <div className="category-bars">
                    {categories.map((cat, i) => (
                        <div key={i} className="category-progress-item">
                            <div className="cat-info">
                                <span className="cat-name">{cat.name}</span>
                                <span className="cat-percent">{cat.percentage}%</span>
                            </div>
                            <div className="progress-track">
                                <div className="progress-fill" style={{ width: `${cat.percentage}%` }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AdminAnalytics;

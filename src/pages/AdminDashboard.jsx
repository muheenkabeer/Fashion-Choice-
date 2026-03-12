import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Search, Bell, Home, Package, ShoppingBag, BarChart2, Settings } from 'lucide-react';
import AdminProducts from '../components/AdminProducts';
import AdminOrders from '../components/AdminOrders';
import AdminAnalytics from '../components/AdminAnalytics';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('inventory');

    useEffect(() => {
        const isAuth = localStorage.getItem('isAdminAuth');
        if (!isAuth) {
            navigate('/admin');
        }
    }, [navigate]);

    const getTabTitle = () => {
        switch(activeTab) {
            case 'inventory': return 'INVENTORY';
            case 'orders': return 'ORDER MANAGEMENT';
            case 'analytics': return 'STORE ANALYTICS';
            default: return 'HOME';
        }
    };

    return (
        <div className="admin-app-container">
            {/* Top Header */}
            <header className="admin-header">
                <button className="admin-icon-btn"><Menu size={24} strokeWidth={1.5} /></button>
                <h1 className="admin-header-title">{getTabTitle()}</h1>
                <div className="admin-header-actions">
                    <button className="admin-icon-btn"><Search size={22} strokeWidth={1.5} /></button>
                    <button className="admin-icon-btn relative" style={{position: 'relative'}}>
                        <Bell size={22} strokeWidth={1.5} />
                        <span className="admin-notification-dot"></span>
                    </button>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="admin-main-content">
                {activeTab === 'inventory' && <AdminProducts />}
                {activeTab === 'orders' && <AdminOrders />}
                {activeTab === 'analytics' && <AdminAnalytics />}
                {activeTab === 'dashboard' && (
                    <div className="admin-coming-soon">
                        <p>Dashboard Overview Coming Soon</p>
                        <button onClick={() => {
                            localStorage.removeItem('isAdminAuth');
                            navigate('/admin');
                        }} className="btn-outline-dark" style={{marginTop: '1.5rem'}}>
                            Log Out
                        </button>
                    </div>
                )}
            </main>

            {/* Bottom Navigation (Mobile First) */}
            <nav className="admin-bottom-nav">
                <button className={`admin-nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
                    <Home size={22} strokeWidth={activeTab === 'dashboard' ? 2.5 : 2} />
                    <span>Home</span>
                </button>
                <button className={`admin-nav-item ${activeTab === 'inventory' ? 'active' : ''}`} onClick={() => setActiveTab('inventory')}>
                    <Package size={22} strokeWidth={activeTab === 'inventory' ? 2.5 : 2} />
                    <span>Inventory</span>
                </button>
                <button className={`admin-nav-item ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
                    <ShoppingBag size={22} strokeWidth={activeTab === 'orders' ? 2.5 : 2} />
                    <span>Orders</span>
                </button>
                <button className={`admin-nav-item ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}>
                    <BarChart2 size={22} strokeWidth={activeTab === 'analytics' ? 2.5 : 2} />
                    <span>Stats</span>
                </button>
                <button className="admin-nav-item" onClick={() => navigate('/')}>
                    <Settings size={22} strokeWidth={2} />
                    <span>Store</span>
                </button>
            </nav>
        </div>
    );
};

export default AdminDashboard;

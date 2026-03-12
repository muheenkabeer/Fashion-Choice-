import React from 'react';
import './AdminOrders.css';

const AdminOrders = () => {
    const orders = [
        { id: '48293', customer: 'Emma Watson', items: 2, amount: 8499, status: 'Pending' },
        { id: '48292', customer: 'Liam Thorne', items: 1, amount: 3299, status: 'Shipped' },
        { id: '48291', customer: 'Olivia Chen', items: 4, amount: 15800, status: 'Delivered' },
        { id: '48290', customer: 'Noah Patel', items: 1, amount: 2499, status: 'Delivered' },
        { id: '48289', customer: 'Ava M.', items: 3, amount: 9650, status: 'Shipped' },
    ];

    const getStatusClass = (status) => {
        switch(status.toLowerCase()) {
            case 'pending': return 'status-pending';
            case 'shipped': return 'status-shipped';
            case 'delivered': return 'status-delivered';
            default: return '';
        }
    };

    return (
        <div className="admin-orders-view fade-in">
            {/* KPI Grid */}
            <div className="orders-kpi-grid">
                <div className="orders-kpi-card">
                    <p className="kpi-label">Today's Revenue</p>
                    <h3 className="kpi-value">₹24,500</h3>
                </div>
                <div className="orders-kpi-card">
                    <p className="kpi-label">New Orders</p>
                    <h3 className="kpi-value">12</h3>
                </div>
                <div className="orders-kpi-card">
                    <p className="kpi-label">To Ship</p>
                    <h3 className="kpi-value">8</h3>
                </div>
                <div className="orders-kpi-card">
                    <p className="kpi-label">Avg Value</p>
                    <h3 className="kpi-value">₹4,250</h3>
                </div>
            </div>

            {/* Recent Transactions List */}
            <div className="orders-transactions-section">
                <div className="orders-section-header">
                    <h3 className="orders-section-title">Recent Transactions</h3>
                    <button className="orders-see-all">See all {'>'}</button>
                </div>

                <div className="orders-list">
                    {orders.map((order, idx) => (
                        <div key={idx} className="order-item">
                            <div className="order-item-left">
                                <h4 className="order-id">Order #{order.id}</h4>
                                <p className="order-customer">{order.customer} • {order.items} item{order.items > 1 ? 's' : ''}</p>
                            </div>
                            <div className="order-item-right">
                                <h4 className="order-amount">₹{order.amount.toLocaleString('en-IN')}</h4>
                                <span className={`order-status-pill ${getStatusClass(order.status)}`}>
                                    {order.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Pagination / Load More Dummy */}
            <button className="orders-load-more">
                Load More Orders
            </button>
        </div>
    );
};

export default AdminOrders;

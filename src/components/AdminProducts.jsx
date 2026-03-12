import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { mockProducts } from '../data/mockData';
import './AdminProducts.css';

const AdminProducts = () => {
    const [activeFilter, setActiveFilter] = useState('all');

    return (
        <div className="admin-inventory-view fade-in">
            {/* Filter Tabs */}
            <div className="inventory-tabs">
                <button 
                    className={`inventory-tab ${activeFilter === 'all' ? 'active' : ''}`}
                    onClick={() => setActiveFilter('all')}
                >
                    All Products
                </button>
                <button 
                    className={`inventory-tab ${activeFilter === 'new' ? 'active' : ''}`}
                    onClick={() => setActiveFilter('new')}
                >
                    New Arrivals
                </button>
                <button 
                    className={`inventory-tab ${activeFilter === 'best' ? 'active' : ''}`}
                    onClick={() => setActiveFilter('best')}
                >
                    Best Sellers
                </button>
            </div>

            {/* Product List */}
            <div className="inventory-list">
                {mockProducts.map((product, index) => (
                    <div key={product.id} className="inventory-card">
                        <div className="inventory-card-image">
                            <img src={product.image} alt={product.name} />
                        </div>
                        <div className="inventory-card-details">
                            <h3 className="inv-product-name">{product.name}</h3>
                            <p className="inv-product-ref">Ref: {90000 + product.id}/{2000 + index*13}</p>
                            <p className="inv-product-price">₹{product.price.toLocaleString('en-IN')}</p>
                            
                            <div className="inv-stock-status">
                                <span className={`status-dot ${index % 3 === 0 ? 'low' : 'in'}`}></span>
                                {index % 3 === 0 ? 'LOW STOCK' : 'IN STOCK'}
                            </div>
                        </div>
                    </div>
                ))}

                {/* Add New Item Button (Card) */}
                <button className="inventory-add-card">
                    <Plus size={24} />
                    <span>Add New Item</span>
                </button>
            </div>
        </div>
    );
};

export default AdminProducts;

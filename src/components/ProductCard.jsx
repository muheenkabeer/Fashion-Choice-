import React from 'react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    
    return (
        <div className="product-card" onClick={() => addToCart(product)}>
            <div className="product-image-container">
                {product.isNew && <span className="badge-new">NEW</span>}
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                    loading="lazy"
                />
                <div className="quick-add-overlay">
                    <span className="quick-add-text">+ QUICK ADD</span>
                </div>
            </div>

            <div className="product-info">
                <span className="product-brand">FASHION CHOICE</span>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">₹{product.price.toLocaleString('en-IN')}</p>
            </div>
        </div>
    );
};

export default ProductCard;

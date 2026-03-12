import React from 'react';
import ProductCard from './ProductCard';
import './ProductGrid.css';

const ProductGrid = ({ title, products }) => {
    return (
        <section className="product-showcase container-pad reveal">
            <div className="section-header">
                <h2 className="section-title">{title}</h2>
            </div>

            <div className="product-grid">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            <div className="view-more-container">
                <button className="btn-outline-dark">View More</button>
            </div>
        </section>
    );
};

export default ProductGrid;

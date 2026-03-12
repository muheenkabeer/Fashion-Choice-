import React from 'react';
import Hero from '../components/Hero';
import CategoryGrid from '../components/CategoryGrid';
import ProductGrid from '../components/ProductGrid';
import AIRecommendation from '../components/AIRecommendation';
import EditorialTrending from '../components/EditorialTrending';
import ReviewsNewsletter from '../components/ReviewsNewsletter';
import { mockProducts } from '../data/mockData';

const Home = () => {
    return (
        <div className="home-page">
            <Hero />
            
            <CategoryGrid />
            
            <AIRecommendation />
            
            <div id="new-arrivals">
                <ProductGrid 
                    title="New Arrivals" 
                    products={mockProducts.filter(p => p.isNew)} 
                />
            </div>

            <div id="editorial">
                <EditorialTrending />
            </div>

            <div id="collections">
                <ProductGrid 
                    title="Best Sellers" 
                    products={mockProducts.slice(2, 6)} 
                />
            </div>

            <ReviewsNewsletter />
        </div>
    );
};

export default Home;

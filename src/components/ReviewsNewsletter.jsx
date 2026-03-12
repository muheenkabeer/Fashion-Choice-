import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import './ReviewsNewsletter.css';

const ReviewsNewsletter = () => {
    return (
        <section className="reviews-newsletter-section">
            <div className="reviews-container reveal">
                <div className="stars">
                    <Star size={20} fill="#111" stroke="#111" />
                    <Star size={20} fill="#111" stroke="#111" />
                    <Star size={20} fill="#111" stroke="#111" />
                    <Star size={20} fill="#111" stroke="#111" />
                    <Star size={20} fill="#111" stroke="#111" />
                </div>
                <blockquote className="review-text">
                    "Honestly the best fit I've ever had. FASHION CHOICE knows exactly how to tailor a coat."
                </blockquote>
                <p className="reviewer-name">- SARET R.</p>
                <div className="carousel-dots">
                    <span className="dot active"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                </div>
            </div>

            <div className="newsletter-container reveal">
                <h3 className="newsletter-title">JOIN OUR NEWSLETTER</h3>
                <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                    <input 
                        type="email" 
                        placeholder="ENTER YOUR EMAIL" 
                        required 
                        className="newsletter-input"
                    />
                    <button type="submit" className="newsletter-submit">
                        <ArrowRight size={20} />
                    </button>
                </form>
            </div>
        </section>
    );
};

export default ReviewsNewsletter;

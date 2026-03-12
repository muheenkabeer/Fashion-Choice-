import React from 'react';
import { Sparkles } from 'lucide-react';
import './AIRecommendation.css';

const AIRecommendation = () => {
    return (
        <section className="ai-stylist-banner container-pad reveal">
            <div className="ai-stylist-content">
                <div className="ai-stylist-header">
                    <div className="icon-circle">
                        <Sparkles size={20} className="sparkle-icon"/>
                    </div>
                </div>
                <h2 className="ai-stylist-title">AI Personal Stylist</h2>
                <p className="ai-stylist-desc">
                    Discover personalized outfits with AI that adapt to your unique preferences. Designed, curated, and styled for you.
                </p>
                <button className="ai-stylist-btn">
                    Get Recommendation
                </button>
            </div>
        </section>
    );
};

export default AIRecommendation;

import React from 'react';
import './EditorialTrending.css';
import { ArrowRight } from 'lucide-react';

const EditorialTrending = () => {
    return (
        <section className="editorial-trending-sections">
            {/* Dark Editorial Block with Video Background */}
            <div className="editorial-block dark-block reveal">
                <div className="editorial-text-center" style={{ zIndex: 10 }}>
                    <span className="editorial-supertitle text-gold">THE OVERCOAT</span>
                    <h2 className="editorial-headline text-white">A masterclass in<br/>minimal tailoring.</h2>
                </div>
                <div className="editorial-image-full video-bg">
                    <video 
                        autoPlay 
                        muted 
                        loop 
                        playsInline 
                        className="editorial-video"
                        poster="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=1200"
                    >
                        <source src="/hero-video.mp4" type="video/mp4" />
                    </video>
                    <div className="editorial-overlay"></div>
                </div>
                <div className="editorial-link-wrapper" style={{ zIndex: 10 }}>
                    <button className="editorial-cta-link text-white">
                        EXPLORE OUTERWEAR <ArrowRight size={16} />
                    </button>
                </div>
            </div>

            {/* Light Editorial Block */}
            <div className="editorial-block light-block reveal">
                <div className="editorial-text-center">
                    <h2 className="editorial-headline text-dark">The Art of<br/>Minimal Chic</h2>
                    <p className="editorial-subtext">
                        Discover the foundation of a modern wardrobe. Clean lines, neutral palettes, and effortless sophistication.
                    </p>
                    <button className="editorial-cta-link text-dark" style={{ marginTop: '1.5rem' }}>
                        READ THE EDITORIAL <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default EditorialTrending;

import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        {/* User's premium women's fashion video */}
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="hero-media"
        >
          <source src="/fashion choice.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay-gradient"></div>
      </div>

      <div className="hero-content fade-in">
        <div className="hero-text-block">
          <p className="hero-subtitle">THE EDIT / AUTUMN WINTER</p>
          <h1 className="hero-title">New Collection<br/>2026</h1>
          <button className="hero-btn">SHOP NOW</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

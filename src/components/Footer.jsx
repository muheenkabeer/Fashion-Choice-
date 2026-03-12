import React from 'react';
import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer reveal">
            <div className="container-pad">
                <div className="footer-top">
                    <div className="footer-brand-section">
                        <h2 className="footer-brand">FASHION CHOICE</h2>
                        <p className="footer-tagline">Redefining modern luxury. Cinematic aesthetics tailored for elegance.</p>
                        <div className="social-links">
                            <a href="/#" className="social-icon" aria-label="Instagram"><Instagram size={18} /></a>
                            <a href="/#" className="social-icon" aria-label="Facebook"><Facebook size={18} /></a>
                            <a href="/#" className="social-icon" aria-label="Twitter"><Twitter size={18} /></a>
                            <a href="/#" className="social-icon" aria-label="YouTube"><Youtube size={18} /></a>
                        </div>
                    </div>

                    <div className="footer-links-group">
                        <a href="/#new-arrivals">New Arrivals</a>
                        <a href="/#dresses">Dresses</a>
                        <a href="/#tops">Tops</a>
                        <a href="/#">Accessories</a>
                    </div>

                    <div className="footer-links-group">
                        <a href="/#">About Us</a>
                        <a href="/#">Careers</a>
                        <a href="/#">Store Locator</a>
                        <a href="/#">Contact</a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Fashion Choice.</p>
                    <div className="footer-bottom-links">
                        <a href="/#">Privacy Policy</a>
                        <a href="/#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

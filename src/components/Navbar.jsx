import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, User, ShoppingCart, Menu, X, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const { cartCount, toggleCart } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

    return (
        <>
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="navbar-container">
                    <div className="nav-left">
                        <button className="icon-btn mobile-toggle" onClick={toggleMobileMenu}>
                            {mobileMenuOpen ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
                        </button>
                    </div>

                    <Link to="/" className="nav-center nav-brand">
                        FASHION CHOICE
                    </Link>

                    <div className="nav-right nav-icons">
                        <div className={`smart-search-wrapper ${isSearchOpen ? 'open' : ''}`}>
                            {isSearchOpen && (
                                <div className="search-input-container">
                                    <Sparkles size={14} className="ai-search-icon" />
                                    <input 
                                        type="text" 
                                        placeholder="Ask AI style search..." 
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        autoFocus
                                    />
                                    <button className="close-search" onClick={() => setIsSearchOpen(false)}>
                                        <X size={16} />
                                    </button>
                                </div>
                            )}
                        </div>
                        <button className="icon-btn search-btn hide-on-mobile" onClick={() => setIsSearchOpen(!isSearchOpen)}>
                            <Search size={24} strokeWidth={1.5} />
                        </button>
                        
                        <Link to="/admin" className="icon-btn hide-on-mobile" title="Admin Portal">
                            <User size={24} strokeWidth={1.5} />
                        </Link>
                        
                        <button className="icon-btn cart-btn" onClick={toggleCart}>
                            <ShoppingCart size={24} strokeWidth={1.5} />
                            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Sliding Side Menu */}
            <div className={`side-menu-overlay ${mobileMenuOpen ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}></div>
            <div className={`side-menu ${mobileMenuOpen ? 'open' : ''}`}>
                <div className="side-menu-header">
                    <button className="close-menu-btn" onClick={() => setMobileMenuOpen(false)}>
                        <X size={32} strokeWidth={1} />
                    </button>
                </div>
                <div className="side-menu-links">
                    <a href="/#" onClick={() => setMobileMenuOpen(false)}>Home</a>
                    <a href="/#new-arrivals" onClick={() => setMobileMenuOpen(false)}>New Arrivals</a>
                    <a href="/#collections" onClick={() => setMobileMenuOpen(false)}>Collections</a>
                    <a href="/#editorial" onClick={() => setMobileMenuOpen(false)}>Editorial</a>
                    <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="menu-admin-link">Admin Portal</Link>
                </div>
            </div>
        </>
    );
};

export default Navbar;

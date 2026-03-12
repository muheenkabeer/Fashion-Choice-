import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import './Checkout.css';

const Checkout = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [isOrderPlaced, setIsOrderPlaced] = useState(false);
    const [orderId, setOrderId] = useState('');

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePlaceOrder = (e) => {
        e.preventDefault();
        // Simulate order placement
        const newOrderId = 'ORD-' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
        setOrderId(newOrderId);
        setIsOrderPlaced(true);
        clearCart();
    };

    const shipping = 150; // Flat INR shipping
    const finalTotal = cartTotal + shipping;

    if (isOrderPlaced) {
        return (
            <div className="checkout-page success-page fade-in">
                <div className="success-container">
                    <CheckCircle size={64} className="success-icon" />
                    <h1 className="success-title">Order Confirmed!</h1>
                    <p className="success-message">Thank you for shopping with Fashion Choice.</p>
                    <div className="order-details-box">
                        <p><strong>Order ID:</strong> {orderId}</p>
                        <p>We've sent a confirmation email to <strong>{formData.email}</strong></p>
                    </div>
                    <button className="btn-primary mt-4" onClick={() => navigate('/')}>Continue Shopping</button>
                </div>
            </div>
        );
    }

    if (cartItems.length === 0) {
        return (
            <div className="checkout-page empty-checkout fade-in">
                <h2>Your cart is empty.</h2>
                <button className="btn-outline dark mt-2" onClick={() => navigate('/')}>Back to Shop</button>
            </div>
        );
    }

    return (
        <div className="checkout-page fade-in">
            <div className="container">

                <div className="checkout-header">
                    <button className="back-btn" onClick={() => navigate(-1)}>
                        <ArrowLeft size={20} /> Back to Cart
                    </button>
                    <h2>Secure Checkout</h2>
                </div>

                <div className="checkout-layout">

                    <div className="checkout-form-container">
                        <h3 className="checkout-section-title">Shipping Information</h3>
                        <form className="checkout-form" onSubmit={handlePlaceOrder}>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>First Name</label>
                                    <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required />
                                </div>
                                <div className="form-group">
                                    <label>Last Name</label>
                                    <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Email Address</label>
                                <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                            </div>

                            <div className="form-group">
                                <label>Phone Number</label>
                                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
                            </div>

                            <div className="form-group">
                                <label>Shipping Address</label>
                                <input type="text" name="address" value={formData.address} onChange={handleChange} required />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>City</label>
                                    <input type="text" name="city" value={formData.city} onChange={handleChange} required />
                                </div>
                                <div className="form-group">
                                    <label>State</label>
                                    <input type="text" name="state" value={formData.state} onChange={handleChange} required />
                                </div>
                                <div className="form-group">
                                    <label>PIN Code</label>
                                    <input type="text" name="zipCode" value={formData.zipCode} onChange={handleChange} required />
                                </div>
                            </div>

                            <button type="submit" className="btn-primary w-100 place-order-btn mt-4">Place Order (₹{finalTotal.toLocaleString('en-IN')})</button>

                        </form>
                    </div>

                    <div className="checkout-summary-container">
                        <div className="checkout-summary">
                            <h3 className="checkout-section-title">Order Summary</h3>

                            <div className="summary-items">
                                {cartItems.map(item => (
                                    <div key={item.id} className="summary-item">
                                        <img src={item.image} alt={item.name} />
                                        <div className="summary-item-info">
                                            <h4>{item.name}</h4>
                                            <p>Qty: {item.quantity}</p>
                                        </div>
                                        <div className="summary-item-price">
                                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="summary-totals">
                                <div className="summary-row">
                                    <span>Subtotal</span>
                                    <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Shipping</span>
                                    <span>₹{shipping.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="summary-row total">
                                    <span>Total</span>
                                    <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Checkout;

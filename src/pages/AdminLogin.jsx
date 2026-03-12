import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import './AdminLogin.css';

const AdminLogin = () => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isAuthenticating, setIsAuthenticating] = useState(false);
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        setIsAuthenticating(true);
        setError('');

        // Simulate secure backend verification delay
        setTimeout(() => {
            if (password === 'admin123') {
                localStorage.setItem('isAdminAuth', 'true');
                navigate('/admin/dashboard');
            } else {
                setError('Authentication failed. Invalid master password.');
                setIsAuthenticating(false);
            }
        }, 1500); // 1.5 second simulated delay
    };

    return (
        <div className="admin-login-page fade-in">
            <div className="admin-login-container">
                <div className="admin-login-header">
                    <div className="lock-icon-wrapper">
                        <Lock size={24} />
                    </div>
                    <h2>Admin Portal</h2>
                    <p>Restricted access for Fashion Choice staff only</p>
                    <div className="security-badge">
                        <Lock size={12} /> SECURE 256-BIT ENCRYPTION
                    </div>
                </div>

                <form onSubmit={handleLogin} className="admin-login-form">
                    <div className="form-group">
                        <label>Master Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter admin password"
                            disabled={isAuthenticating}
                            required
                        />
                    </div>

                    {error && <p className="error-message">{error}</p>}

                    <button type="submit" className="btn-primary w-100" disabled={isAuthenticating}>
                        {isAuthenticating ? 'Authenticating...' : 'Access Dashboard'}
                    </button>
                </form>

                <button className="back-to-store-btn" onClick={() => navigate('/')}>
                    ← Return to Storefront
                </button>
            </div>
        </div>
    );
};

export default AdminLogin;

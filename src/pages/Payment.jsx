import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './Login.css'; // Reuse glassmorphism styles
import './Payment.css';

function Payment() {
    const { user, isPaidManager } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handlePayment = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await api.post('/auth/pay');
            if (response.data.isPaidManager) {
                // In a real app, we might need to refresh the user context
                // For now, let's just navigate back to dashboard
                // The user might need to log out and log back in or we can update context if supported
                alert('Payment Successful! You are now a Premium Manager.');
                window.location.href = '/manager/dashboard'; // Force reload to update context
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Payment failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (isPaidManager) {
        return (
            <div className="login-page">
                <div className="login-overlay"></div>
                <div className="login-container">
                    <div className="login-card glass">
                        <div className="login-logo-circle">
                            <span className="login-logo-icon">✅</span>
                        </div>
                        <h1 className="login-title">Already Premium</h1>
                        <p className="login-subtitle">You have full access to manage your packages.</p>
                        <button onClick={() => navigate('/manager/dashboard')} className="login-btn">
                            Go to Dashboard
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="login-page">
            <div className="login-overlay"></div>
            <div className="login-container signup-container">
                <div className="login-card glass">
                    <div className="login-header">
                        <div className="login-logo-circle">
                            <span className="login-logo-icon">💎</span>
                        </div>
                        <h1 className="login-title">Premium Manager</h1>
                        <p className="login-subtitle">Subscribe to start adding your destinations and offers</p>
                    </div>

                    <div className="payment-plans">
                        <div className="payment-plan card-active">
                            <div className="plan-header">
                                <span className="plan-badge">MOST POPULAR</span>
                                <h2 className="plan-name">Lifetime Access</h2>
                                <div className="plan-price">
                                    <span className="currency">$</span>
                                    <span className="amount">99</span>
                                    <span className="period">/one-time</span>
                                </div>
                            </div>
                            <ul className="plan-features">
                                <li><span>✓</span> Add unlimited destinations</li>
                                <li><span>✓</span> Create exclusive offers</li>
                                <li><span>✓</span> Priority support</li>
                                <li><span>✓</span> Manager dashboard access</li>
                            </ul>

                            {error && (
                                <div className="login-error animate-fade-in">
                                    <span className="error-icon">⚠️</span>
                                    <span className="error-text">{error}</span>
                                </div>
                            )}

                            <button
                                onClick={handlePayment}
                                className={`login-btn ${loading ? 'loading' : ''}`}
                                disabled={loading}
                            >
                                {loading ? <div className="spinner"></div> : 'Upgrade Now'}
                            </button>
                        </div>
                    </div>

                    <p className="payment-disclaimer">
                        Secure transaction powered by DemoGate. No actual money will be charged.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Payment;

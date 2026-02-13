import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

function Login() {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (!formData.username || !formData.password) {
            setError('Please enter your credentials');
            setLoading(false);
            return;
        }

        try {
            const result = await login(formData.username, formData.password);

            if (result.success) {
                navigate('/');
            } else {
                setError(result.message);
            }
        } catch (err) {
            setError('An unexpected error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-overlay"></div>
            <div className="login-container">
                <div className="login-card glass">
                    <div className="login-header">
                        <div className="login-logo-circle">
                            <span className="login-logo-icon">✈️</span>
                        </div>
                        <h1 className="login-title">Trip Mania</h1>
                        <p className="login-subtitle">Continue your global adventure</p>
                    </div>

                    <form className="login-form" onSubmit={handleSubmit}>
                        {error && (
                            <div className="login-error animate-fade-in">
                                <span className="error-icon">⚠️</span>
                                <span className="error-text">{error}</span>
                            </div>
                        )}

                        <div className="input-group">
                            <div className="input-field">
                                <input
                                    type="text"
                                    id="username"
                                    name="username"
                                    required
                                    value={formData.username}
                                    onChange={handleChange}
                                    disabled={loading}
                                    placeholder=" "
                                />
                                <label htmlFor="username">Username</label>
                                <span className="input-icon">👤</span>
                            </div>
                        </div>

                        <div className="input-group">
                            <div className="input-field">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    required
                                    value={formData.password}
                                    onChange={handleChange}
                                    disabled={loading}
                                    placeholder=" "
                                />
                                <label htmlFor="password">Password</label>
                                <span className="input-icon">🔒</span>
                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                    tabIndex="-1"
                                >
                                    {showPassword ? '👁️' : '👁️‍🗨️'}
                                </button>
                            </div>
                        </div>

                        <div className="login-options">
                            <label className="remember-me">
                                <input type="checkbox" />
                                <span>Remember me</span>
                            </label>
                            <a href="#" className="forgot-password">Forgot password?</a>
                        </div>

                        <button
                            type="submit"
                            className={`login-btn ${loading ? 'loading' : ''}`}
                            disabled={loading}
                        >
                            {loading ? (
                                <div className="spinner"></div>
                            ) : (
                                'Sign In'
                            )}
                        </button>
                    </form>

                    <div className="login-footer">
                        <p>
                            New explorer?{' '}
                            <Link to="/signup" className="signup-link">
                                Create an account
                            </Link>
                        </p>
                    </div>

                    <div className="demo-credentials-badge">
                        <span className="badge-label">Demo access</span>
                        <div className="badge-tooltip">
                            <p><strong>Admin:</strong> Admin / Admin@123</p>
                            <p><strong>Manager:</strong> Manager / Manager@123</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;

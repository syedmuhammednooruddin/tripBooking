import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

function Signup() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'user',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        setError('');
    };

    const validateForm = () => {
        if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
            setError('Please fill in all fields');
            return false;
        }

        if (formData.username.length < 3) {
            setError('Username must be at least 3 characters');
            return false;
        }

        const emailRegex = /^\S+@\S+\.\S+$/;
        if (!emailRegex.test(formData.email)) {
            setError('Please enter a valid email address');
            return false;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return false;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!validateForm()) {
            return;
        }

        setLoading(true);

        try {
            const result = await signup(formData.username, formData.email, formData.password, formData.role);

            if (result.success) {
                navigate('/');
            } else {
                setError(result.message);
            }
        } catch (err) {
            setError('Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-overlay"></div>
            <div className="login-container signup-container">
                <div className="login-card glass">
                    <div className="login-header">
                        <div className="login-logo-circle">
                            <span className="login-logo-icon">✈️</span>
                        </div>
                        <h1 className="login-title">Join Trip Mania</h1>
                        <p className="login-subtitle">Start your global adventure today</p>
                    </div>

                    <form className="login-form" onSubmit={handleSubmit}>
                        {error && (
                            <div className="login-error animate-fade-in">
                                <span className="error-icon">⚠️</span>
                                <span className="error-text">{error}</span>
                            </div>
                        )}

                        <div className="input-group">
                            <div className="role-selection">
                                <label className="role-label">I want to join as:</label>
                                <div className="role-options">
                                    <label className={`role-option ${formData.role === 'user' ? 'active' : ''}`}>
                                        <input
                                            type="radio"
                                            name="role"
                                            value="user"
                                            checked={formData.role === 'user'}
                                            onChange={handleChange}
                                        />
                                        <span className="option-content">
                                            <span className="option-icon">👤</span>
                                            <span className="option-text">Traveler</span>
                                        </span>
                                    </label>
                                    <label className={`role-option ${formData.role === 'manager' ? 'active' : ''}`}>
                                        <input
                                            type="radio"
                                            name="role"
                                            value="manager"
                                            checked={formData.role === 'manager'}
                                            onChange={handleChange}
                                        />
                                        <span className="option-content">
                                            <span className="option-icon">💼</span>
                                            <span className="option-text">Manager</span>
                                        </span>
                                    </label>
                                </div>
                            </div>
                        </div>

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
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    disabled={loading}
                                    placeholder=" "
                                />
                                <label htmlFor="email">Email</label>
                                <span className="input-icon">📧</span>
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

                        <div className="input-group">
                            <div className="input-field">
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    required
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    disabled={loading}
                                    placeholder=" "
                                />
                                <label htmlFor="confirmPassword">Confirm Password</label>
                                <span className="input-icon">🔒</span>
                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    tabIndex="-1"
                                >
                                    {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className={`login-btn ${loading ? 'loading' : ''}`}
                            disabled={loading}
                        >
                            {loading ? (
                                <div className="spinner"></div>
                            ) : (
                                'Create Account'
                            )}
                        </button>
                    </form>

                    <div className="login-footer">
                        <p>
                            Already a member?{' '}
                            <Link to="/login" className="signup-link">
                                Sign in here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Signup;

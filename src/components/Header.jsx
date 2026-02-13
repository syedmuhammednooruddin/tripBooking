import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Header.css';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout, isAuthenticated, isAdmin, isManager } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const getDashboardLink = () => {
    if (isAdmin) return '/admin/dashboard';
    if (isManager) return '/manager/dashboard';
    return '/dashboard';
  };

  return (
    <header className="header glass">
      <div className="container">
        <nav className="nav">
          <Link to="/" className="nav-brand">
            <span className="nav-logo">✈️</span>
            <span className="nav-title gradient-text">Trip Mania</span>
          </Link>

          <button
            className="nav-toggle"
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
          >
            <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>

          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li className="nav-item">
              <a href="/#home" className="nav-link">Home</a>
            </li>
            <li className="nav-item">
              <a href="/#destinations" className="nav-link">Destinations</a>
            </li>

            {isAuthenticated ? (
              <>
                <li className="nav-item">
                  <Link to={getDashboardLink()} className="nav-link">
                    {isManager ? '⚙️ Dashboard' : '📋 My Bookings'}
                  </Link>
                </li>
                <li className="nav-item user-menu">
                  <span className="user-greeting">👤 {user?.username}</span>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline btn-sm" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link to="/login" className="nav-link">Login</Link>
                </li>
                <li className="nav-item">
                  <Link to="/signup">
                    <button className="btn btn-primary btn-sm">Sign Up</button>
                  </Link>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;

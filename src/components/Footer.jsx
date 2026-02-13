import { Link } from 'react-router-dom';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import './Footer.css';

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3 className="footer-title">
                            <span className="footer-logo">✈️</span>
                            <span className="gradient-text">Trip Mania</span>
                        </h3>
                        <p className="footer-description">
                            Your gateway to unforgettable adventures around the world.
                            Discover, explore, and create memories that last a lifetime.
                        </p>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-heading">Quick Links</h4>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/search">Destinations</Link></li>
                            <li><Link to="/login">Login</Link></li>
                            <li><Link to="/signup">Signup</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-heading">Popular</h4>
                        <ul className="footer-links">
                            <li><Link to="/search?q=Bali">Bali</Link></li>
                            <li><Link to="/search?q=Paris">Paris</Link></li>
                            <li><Link to="/search?q=Tokyo">Tokyo</Link></li>
                            <li><Link to="/search?q=Swiss Alps">Swiss Alps</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-heading">Connect</h4>
                        <div className="social-links">
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                                <FaLinkedin />
                            </a>
                            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
                                <FaGithub />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {currentYear} Trip Mania. All rights reserved.
                    </p>
                    <div className="footer-legal">
                        <Link to="/">Privacy Policy</Link>
                        <span className="separator">•</span>
                        <Link to="/">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;

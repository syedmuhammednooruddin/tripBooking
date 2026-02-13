import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './DestinationCard.css';

function DestinationCard({ destination, onBookClick }) {
    const navigate = useNavigate();
    const { isAuth, isManager } = useAuth();

    // Slideshow state
    const [currentIndex, setCurrentIndex] = useState(0);
    const images = destination.images && destination.images.length > 0
        ? destination.images
        : [destination.image];

    // Auto-slide effect
    useEffect(() => {
        if (images.length <= 1) return;

        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 4000); // 4 seconds timeout

        return () => clearInterval(timer);
    }, [images.length]);

    const handleNext = (e) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const handlePrev = (e) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const handleBookClick = (e) => {
        e.stopPropagation();
        if (onBookClick) {
            onBookClick(destination);
        }
    };

    const handleCardClick = () => {
        navigate(`/destination/${destination.id}`, { state: { selectedImageIndex: currentIndex } });
    };

    return (
        <div className="destination-card glass animate-fade-in" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
            <div className="card-image-wrapper">
                <img
                    src={images[currentIndex]}
                    alt={destination.name}
                    className="card-image slideshow-animation"
                    key={currentIndex}
                    loading="lazy"
                />

                {images.length > 1 && (
                    <>
                        <button className="nav-arrow prev" onClick={handlePrev}>‹</button>
                        <button className="nav-arrow next" onClick={handleNext}>›</button>
                        <div className="slide-indicators">
                            {images.map((_, idx) => (
                                <div
                                    key={idx}
                                    className={`indicator-dot ${idx === currentIndex ? 'active' : ''}`}
                                />
                            ))}
                        </div>
                    </>
                )}

                <div className="card-badge">
                    ⭐ {destination.rating}
                </div>
            </div>

            <div className="card-content">
                <h3 className="card-title">{destination.name}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p className="card-location">📍 {destination.location}</p>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-text-tertiary)' }}>🕒 {destination.duration} Days</span>
                </div>
                <p className="card-description">{destination.description}</p>

                <div className="card-footer">
                    <div className="card-price">
                        <span className="price-label">From</span>
                        <span className="price-amount gradient-text">${destination.price}</span>
                        <span className="price-period">/person</span>
                    </div>
                    {!isManager && (
                        <button
                            className="btn btn-primary btn-sm"
                            onClick={handleBookClick}
                        >
                            Book Now
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default DestinationCard;

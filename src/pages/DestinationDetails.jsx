import { useState, useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import './DestinationDetails.css';

function DestinationDetails({ onBookClick }) {
    const { isManager } = useAuth();
    const { id } = useParams();
    const location = useLocation();
    const [destination, setDestination] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDestination = async () => {
            try {
                const response = await api.get(`/destinations/${id}`);
                setDestination(response.data);
            } catch (error) {
                console.error('Error fetching destination details:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchDestination();
    }, [id]);

    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Get selected image from navigation state if available
    const selectedImageIndex = location.state?.selectedImageIndex ?? 0;

    if (loading) return <div className="loading">Loading destination details...</div>;
    if (!destination) return <div className="error">Destination not found.</div>;

    // Safety check for offers
    const offers = destination.offers || [];
    const activeOffer = offers.length > 0 ? offers[0] : null;

    // Use the image clicked by the user as the primary backdrop
    const allImages = destination.images && destination.images.length > 0 ? destination.images : [destination.image];
    const backdropImage = allImages[selectedImageIndex] || destination.backdropImage || destination.image;

    return (
        <div className="destination-details-page">
            <div
                className="details-hero-background"
                style={{
                    backgroundImage: `url(${backdropImage})`,
                    filter: `blur(${Math.min(scrollY / 50, 10)}px)`,
                    opacity: 1 - Math.min(scrollY / 700, 0.5)
                }}
            />
            <div className="details-hero">
                <div className="details-hero-overlay"></div>
                <div className="container details-hero-content">
                    <div className="details-badge">{destination.category || 'Destination'}</div>
                    <h1 className="animate-fade-in-up">{destination.name || 'Unknown Destination'}</h1>
                    <p className="details-location animate-fade-in-up delay-1">📍 {destination.location || 'Unknown Location'}</p>
                </div>
            </div>

            <div className="container details-main">
                <div className="details-grid">
                    <div className="details-info animate-slide-in-left">
                        <section className="details-section">
                            <h2>About this Destination</h2>
                            <p className="description-text">{destination.description || 'No description available.'}</p>
                        </section>

                        <section className="details-section">
                            <h2>What to Expect</h2>
                            <div className="amenities-grid">
                                {destination.features?.map((feature, index) => (
                                    <div key={index} className="amenity-item">✨ {feature}</div>
                                )) || (
                                        <>
                                            <div className="amenity-item">✨ Premium Experience</div>
                                            <div className="amenity-item">🛡️ Safe Travel</div>
                                            <div className="amenity-item">📸 Picture Perfect</div>
                                            <div className="amenity-item">🗺️ Expert Guide</div>
                                        </>
                                    )}
                            </div>
                        </section>
                    </div>

                    <div className="details-sidebar animate-slide-in-right">
                        <div className="booking-card glass">
                            <div className="price-tag">
                                {activeOffer ? (
                                    <div className="price-container-vertical">
                                        <div className="price-row dimmed">
                                            <span className="label-sm">Regular Price</span>
                                            <span className="original-price">${destination.price}</span>
                                        </div>
                                        <div className="price-row highlight">
                                            <span className="label-sm gradient-text spread-items">
                                                <span className="price-tag-icon">🏷️</span> {activeOffer.discount}% OFF
                                            </span>
                                            <span className="discounted-price">
                                                ${(destination.price * (1 - activeOffer.discount / 100)).toFixed(2)}
                                            </span>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <span className="label">Starting from</span>
                                        <span className="price">${destination.price || 0}</span>
                                    </>
                                )}
                                <span className="per-person">/ person</span>
                                <span className="duration-tag" style={{ marginLeft: '10px', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                                    🕒 {destination.duration || 3} Days
                                </span>
                            </div>
                            {!isManager && (
                                <>
                                    <button
                                        className="btn btn-primary btn-block"
                                        onClick={() => onBookClick(destination)}
                                    >
                                        Book This Trip
                                    </button>
                                    <p className="booking-note">⭐ Instant confirmation • No hidden fees</p>
                                </>
                            )}
                            {isManager && (
                                <p className="booking-note" style={{ textAlign: 'center', opacity: 0.7 }}>
                                    Staff accounts are restricted from booking.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DestinationDetails;

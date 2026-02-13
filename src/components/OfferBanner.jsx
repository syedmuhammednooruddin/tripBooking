import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './OfferBanner.css';

function OfferBanner() {
    const [offers, setOffers] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        fetchOffers();
    }, []);

    useEffect(() => {
        if (offers.length > 0) {
            const interval = setInterval(() => {
                setCurrentIndex((prev) => (prev + 1) % offers.length);
            }, 5000);
            return () => clearInterval(interval);
        }
    }, [offers.length]);

    const fetchOffers = async () => {
        try {
            const response = await api.get('/offers');
            setOffers(response.data);
        } catch (error) {
            console.error('Error fetching offers:', error);
        }
    };

    if (offers.length === 0) {
        return null;
    }

    const currentOffer = offers[currentIndex];
    const originalPrice = currentOffer.destinationId?.price || 0;
    const discount = currentOffer.offerType === 'percentage' ? (currentOffer.discount || currentOffer.discountValue || 0) : 0;
    const discountedPrice = currentOffer.offerType === 'flat'
        ? originalPrice - currentOffer.discountValue
        : originalPrice - (originalPrice * discount / 100);

    const handleBannerClick = () => {
        if (currentOffer.destinationId?.id) {
            navigate(`/destination/${currentOffer.destinationId.id}`);
        }
    };

    const getOfferLabel = () => {
        switch (currentOffer.offerType) {
            case 'bogo': return '🎁 BUY 1 GET 1 FREE';
            case 'student': return '🎓 STUDENT SPECIAL';
            case 'corporate': return '🏢 CORPORATE DEAL';
            case 'flat': return `💰 $${currentOffer.discountValue} OFF`;
            default: return `🔥 ${currentOffer.discount}% OFF`;
        }
    };

    return (
        <div className="offer-overlay-banner glass animate-fade-in" onClick={handleBannerClick}>
            <div className="offer-overlay-container">
                <span className="offer-overlay-badge">{getOfferLabel()}</span>
                <div className="offer-overlay-text">
                    <h3 className="offer-overlay-title">{currentOffer.title}</h3>
                    <p className="offer-overlay-desc">{currentOffer.description}</p>
                </div>
                <button className="btn btn-primary btn-sm offer-overlay-cta">
                    Claim Deal
                </button>
            </div>
        </div>
    );
}

export default OfferBanner;

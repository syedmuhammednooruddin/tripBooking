import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';

function Hero({ onSearchClick }) {
    const [searchData, setSearchData] = useState({
        destination: '',
        date: '',
        guests: '2'
    });

    const navigate = useNavigate();

    const backgroundImages = [
        'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1920&h=1080&fit=crop', // Paris
        'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1920&h=1080&fit=crop', // Tokyo
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1920&h=1080&fit=crop', // Swiss Alps
        'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920&h=1080&fit=crop', // Santorini
        'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1920&h=1080&fit=crop'  // Bali
    ];

    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex(prevIndex => (prevIndex + 1) % backgroundImages.length);
        }, 5000); // Change image every 5 seconds

        return () => clearInterval(interval);
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setSearchData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSearch = (e) => {
        e.preventDefault();
        const queryParams = new URLSearchParams({
            q: searchData.destination,
            date: searchData.date,
            guests: searchData.guests
        }).toString();

        navigate(`/search?${queryParams}`);

        // Reset search bar
        setSearchData({
            destination: '',
            date: '',
            guests: '2'
        });
    };

    return (
        <section className="hero" id="home">
            {backgroundImages.map((img, index) => (
                <div
                    key={index}
                    className={`hero-background ${index === currentImageIndex ? 'active' : ''}`}
                    style={{ backgroundImage: `url(${img})` }}
                />
            ))}
            <div className="hero-overlay"></div>
            <div className="hero-content container">
                <div className="hero-text animate-fade-in">
                    <h1 className="hero-title">
                        Discover Your Next
                        <span className="gradient-text"> Adventure</span>
                    </h1>
                    <p className="hero-subtitle">
                        Explore breathtaking destinations around the world and create unforgettable memories
                    </p>
                </div>

                <form className="search-box glass animate-scale-in" onSubmit={handleSearch}>
                    <div className="search-field">
                        <label htmlFor="destination" className="search-label">
                            📍 Destination
                        </label>
                        <input
                            type="text"
                            id="destination"
                            name="destination"
                            placeholder="Where to?"
                            className="search-input"
                            value={searchData.destination}
                            onChange={handleInputChange}
                        />
                    </div>

                    <div className="search-field">
                        <label htmlFor="date" className="search-label">
                            📅 Date
                        </label>
                        <input
                            type="date"
                            id="date"
                            name="date"
                            className="search-input"
                            value={searchData.date}
                            onChange={handleInputChange}
                        />
                    </div>

                    <div className="search-field">
                        <label htmlFor="guests" className="search-label">
                            👥 Guests
                        </label>
                        <input
                            type="number"
                            id="guests"
                            name="guests"
                            className="search-input"
                            min="1"
                            max="20"
                            placeholder="Count"
                            value={searchData.guests}
                            onChange={handleInputChange}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary search-btn">
                        🔍 Search
                    </button>
                </form>
            </div>
        </section>
    );
}

export default Hero;

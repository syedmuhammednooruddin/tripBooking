import { useState, useEffect } from 'react';
import api from '../services/api';
import DestinationCard from './DestinationCard';
import './FeaturedDestinations.css';

function FeaturedDestinations({ onBookClick, searchQuery }) {
    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDestinations();
    }, [searchQuery]);

    const fetchDestinations = async () => {
        try {
            setLoading(true);
            const response = await api.get(`/destinations${searchQuery ? `?search=${searchQuery}` : ''}`);
            setDestinations(response.data);
        } catch (error) {
            console.error('Error fetching destinations:', error);
            // Fallback to placeholder data if API fails
            setDestinations([
                {
                    _id: '1',
                    name: 'Bali Paradise',
                    location: 'Bali, Indonesia',
                    description: 'Experience tropical paradise with pristine beaches, ancient temples, and vibrant culture.',
                    price: 899,
                    rating: 4.9,
                    image: 'https://via.placeholder.com/600x400/8B45FF/FFFFFF?text=Bali+Paradise'
                },
                {
                    _id: '2',
                    name: 'Paris Romance',
                    location: 'Paris, France',
                    description: 'Discover the city of love with iconic landmarks, world-class cuisine, and timeless elegance.',
                    price: 1299,
                    rating: 4.8,
                    image: 'https://via.placeholder.com/600x400/FF4593/FFFFFF?text=Paris+Romance'
                },
                {
                    _id: '3',
                    name: 'Tokyo Nights',
                    location: 'Tokyo, Japan',
                    description: 'Immerse yourself in the perfect blend of ancient traditions and cutting-edge technology.',
                    price: 1199,
                    rating: 4.9,
                    image: 'https://via.placeholder.com/600x400/3FBAEB/FFFFFF?text=Tokyo+Nights'
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <section className="featured-destinations" id="destinations">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Loading destinations...</h2>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="featured-destinations" id="destinations">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">
                        Featured <span className="gradient-text">Destinations</span>
                    </h2>
                    <p className="section-subtitle">
                        Discover our handpicked selection of breathtaking destinations around the world
                    </p>
                </div>

                <div className="destinations-grid">
                    {destinations.map(destination => (
                        <DestinationCard
                            key={destination._id}
                            destination={destination}
                            onBookClick={onBookClick}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FeaturedDestinations;

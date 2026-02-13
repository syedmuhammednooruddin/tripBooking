import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../services/api';
import DestinationCard from '../components/DestinationCard';
import './SearchResults.css';

function SearchResults({ onBookClick }) {
    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(true);
    const location = useLocation();

    // Parse query parameters
    const queryParams = new URLSearchParams(location.search);
    const searchQuery = queryParams.get('q') || '';
    const dateQuery = queryParams.get('date') || '';
    const guestsQuery = queryParams.get('guests') || '';

    useEffect(() => {
        fetchSearchResults();
    }, [location.search]);

    const fetchSearchResults = async () => {
        try {
            setLoading(true);
            const response = await api.get(`/destinations?search=${searchQuery}`);
            setDestinations(response.data);
        } catch (error) {
            console.error('Error fetching search results:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="search-results-page section">
            <div className="container">
                <div className="search-header animate-fade-in">
                    <h1 className="section-title">
                        Search <span className="gradient-text">Results</span>
                    </h1>
                    <p className="search-summary">
                        {loading ? 'Searching...' : `Found ${destinations.length} destinations matching "${searchQuery}"`}
                    </p>
                </div>

                {loading ? (
                    <div className="loading-state">
                        <div className="loader"></div>
                        <p>Finding the best trips for you...</p>
                    </div>
                ) : destinations.length > 0 ? (
                    <div className="destinations-grid">
                        {destinations.map(destination => (
                            <DestinationCard
                                key={destination.id}
                                destination={destination}
                                onBookClick={onBookClick}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="no-results glass animate-scale-in">
                        <div className="no-results-icon">🔍</div>
                        <h3>No matches found</h3>
                        <p>We couldn't find any destinations matching your search. Try different keywords or explore our featured trips!</p>
                        <button className="btn btn-primary" onClick={() => window.location.href = '/'}>
                            Back to Home
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default SearchResults;

import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './Dashboard.css';

function ManagerDashboard() {
    const { user, isPaidManager, isAdmin } = useAuth();
    const isPaid = isPaidManager || isAdmin;
    const [destinations, setDestinations] = useState([]);
    const [offers, setOffers] = useState([]);
    const [showDestinationForm, setShowDestinationForm] = useState(false);
    const [showOfferForm, setShowOfferForm] = useState(false);
    const [editingDestination, setEditingDestination] = useState(null);
    const [selectedDestinationForOffer, setSelectedDestinationForOffer] = useState(null);
    const [editingOffer, setEditingOffer] = useState(null);
    const [activeTab, setActiveTab] = useState(isAdmin ? 'managers' : 'overview');
    const [loading, setLoading] = useState(true);
    const [managers, setManagers] = useState([]);
    const [selectedManagerDetails, setSelectedManagerDetails] = useState(null);
    const [managerLoading, setManagerLoading] = useState(false);

    const [destinationForm, setDestinationForm] = useState({
        name: '',
        location: '',
        description: '',
        price: '',
        rating: '4.5',
        image: '',
        backdropImage: '',
        category: '',
        features: '',
    });

    const [offerForm, setOfferForm] = useState({
        title: '',
        description: '',
        offerType: 'percentage',
        discountValue: '',
        destinationId: '',
        bannerImage: '',
        validUntil: '',
    });

    useEffect(() => {
        fetchData();
        if (isAdmin) {
            fetchManagers();
        }
    }, [isAdmin]);

    const fetchData = async () => {
        try {
            const managerId = user?._id || user?.id;
            const [destRes, offerRes] = await Promise.all([
                api.get(`/destinations?managerId=${managerId}`),
                api.get(`/offers?managerId=${managerId}`),
            ]);
            setDestinations(destRes.data);
            setOffers(offerRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchManagers = async () => {
        try {
            const res = await api.get('/admin/managers');
            setManagers(res.data);
        } catch (error) {
            console.error('Error fetching managers:', error);
        }
    };

    const fetchManagerDetails = async (managerId) => {
        setManagerLoading(true);
        try {
            const res = await api.get(`/admin/managers/${managerId}/details`);
            setSelectedManagerDetails(res.data);
        } catch (error) {
            console.error('Error fetching manager details:', error);
            alert('Failed to load manager details');
        } finally {
            setManagerLoading(false);
        }
    };

    const handleDestinationSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = {
                ...destinationForm,
                price: Number(destinationForm.price),
                rating: Number(destinationForm.rating),
                features: destinationForm.features ? destinationForm.features.split(',').map(f => f.trim()) : [],
            };

            // Ensure image is not empty to pass validation
            if (!data.image && data.backdropImage) {
                data.image = data.backdropImage;
            } else if (!data.image) {
                // Fallback for missing image if somehow required by backend
                data.image = 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1000';
            }

            // Remove backdropImage if empty to avoid isUrl validation error
            if (!data.backdropImage) {
                delete data.backdropImage;
            }

            if (editingDestination) {
                await api.put(`/destinations/${editingDestination._id}`, data);
            } else {
                await api.post('/destinations', data);
            }

            fetchData();
            resetDestinationForm();
        } catch (error) {
            alert(error.response?.data?.message || 'Error saving destination');
        }
    };

    const handleOfferSubmit = async (e) => {
        e.preventDefault();
        try {
            const validUntilDate = new Date();
            const durationDays = Number(offerForm.duration) || 30;
            validUntilDate.setDate(validUntilDate.getDate() + durationDays);

            const data = {
                title: `${selectedDestinationForOffer.name} Special Offer`,
                description: offerForm.description || `Exclusive limited-time deal for ${selectedDestinationForOffer.name}!`,
                offerType: 'percentage',
                discountValue: Number(offerForm.discountValue) || 0,
                discount: Number(offerForm.discountValue) || 0,
                destinationId: selectedDestinationForOffer._id || selectedDestinationForOffer.id,
                bannerImage: offerForm.bannerImage || selectedDestinationForOffer.image,
                validUntil: validUntilDate.toISOString(),
            };

            if (editingOffer) {
                await api.put(`/offers/${editingOffer._id || editingOffer.id}`, data);
            } else {
                await api.post('/offers', data);
            }

            fetchData();
            resetOfferForm();
        } catch (error) {
            alert(error.response?.data?.message || 'Error saving offer');
        }
    };

    const handleEditOffer = (offer) => {
        setEditingOffer(offer);
        setSelectedDestinationForOffer(offer.destinationId);

        // Calculate duration if possible, otherwise default to 30
        const validUntil = new Date(offer.validUntil);
        const now = new Date();
        const diffDays = Math.max(1, Math.ceil((validUntil - now) / (1000 * 60 * 60 * 24)));

        setOfferForm({
            discountValue: offer.discountValue || offer.discount,
            duration: diffDays,
            bannerImage: offer.bannerImage,
            description: offer.description,
        });
        setActiveTab('offers');
        setShowOfferForm(true);
    };

    const handleDeleteOffer = async (id) => {
        if (window.confirm('Are you sure you want to delete this offer?')) {
            try {
                await api.delete(`/offers/${id}`);
                fetchData();
            } catch (error) {
                alert('Error deleting offer');
            }
        }
    };

    const handleDeleteDestination = async (id) => {
        if (window.confirm('Are you sure you want to delete this destination?')) {
            try {
                await api.delete(`/destinations/${id}`);
                fetchData();
            } catch (error) {
                alert('Error deleting destination');
            }
        }
    };

    const handleEditDestination = (dest) => {
        setEditingDestination(dest);
        setDestinationForm({
            name: dest.name,
            location: dest.location,
            description: dest.description,
            price: dest.price,
            rating: dest.rating,
            image: dest.image,
            backdropImage: dest.backdropImage || '',
            category: dest.category,
            features: dest.features.join(', '),
        });
        setShowDestinationForm(true);
    };

    const resetDestinationForm = () => {
        setDestinationForm({
            name: '',
            location: '',
            description: '',
            price: '',
            rating: '4.5',
            image: '',
            backdropImage: '',
            category: '',
            features: '',
        });
        setEditingDestination(null);
        setShowDestinationForm(false);
    };

    const resetOfferForm = () => {
        setOfferForm({
            title: '',
            description: '',
            offerType: 'percentage',
            discountValue: '',
            destinationId: '',
            bannerImage: '',
            validUntil: '',
        });
        setSelectedDestinationForOffer(null);
        setEditingOffer(null);
        setShowOfferForm(false);
    };

    if (loading) {
        return <div className="dashboard-loading">Loading Management Suite...</div>;
    }

    return (
        <div className={`dashboard-layout ${isAdmin ? 'admin-theme' : ''}`}>
            {/* Premium Sidebar */}
            <aside className="dashboard-sidebar glass">
                <div className="sidebar-header">
                    <span className="nav-logo">✈️</span>
                    <h2>TripMania</h2>
                </div>
                <nav className="sidebar-nav">
                    {!isAdmin && (
                        <>
                            <div
                                className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
                                onClick={() => setActiveTab('overview')}
                            >
                                <span className="nav-icon">📊</span>
                                <span>Overview</span>
                            </div>
                            <div
                                className={`nav-item ${activeTab === 'destinations' ? 'active' : ''}`}
                                onClick={() => setActiveTab('destinations')}
                            >
                                <span className="nav-icon">🌍</span>
                                <span>Destinations</span>
                            </div>
                            <div
                                className={`nav-item ${activeTab === 'offers' ? 'active' : ''}`}
                                onClick={() => setActiveTab('offers')}
                            >
                                <span className="nav-icon">🏷️</span>
                                <span>My Offers</span>
                            </div>
                        </>
                    )}
                    {isAdmin && (
                        <div
                            className={`nav-item ${activeTab === 'managers' ? 'active' : ''}`}
                            onClick={() => setActiveTab('managers')}
                        >
                            <span className="nav-icon">👮</span>
                            <span>Managers</span>
                        </div>
                    )}
                </nav>
                <div className="sidebar-footer">
                    <div className="nav-item" onClick={() => window.location.href = '/'}>
                        <span className="nav-icon">🏠</span>
                        <span>Back to Home</span>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="dashboard-main">
                <header className="content-header">
                    <div className="header-text">
                        <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
                        <p>Welcome back, {user?.username}!</p>
                    </div>
                    {!isPaid && (
                        <button className="upgrade-link-btn" onClick={() => window.location.href = '/payment'}>
                            <span>💎</span> Upgrade to Premium
                        </button>
                    )}
                </header>

                {!isPaid && (
                    <div className="premium-alert glass animate-fade-in">
                        <div className="alert-content">
                            <span className="alert-icon">💎</span>
                            <div className="alert-text">
                                <h3>Unlock the Full Journey</h3>
                                <p>You're currently on the restricted tier. Upgrade to **Premium** to unlock unlimited destination listings, custom promotions, and priority support.</p>
                            </div>
                        </div>
                        <button className="upgrade-link-btn" onClick={() => window.location.href = '/payment'}>
                            <span>💎</span> Upgrade to Premium
                        </button>
                    </div>
                )}

                {activeTab === 'overview' && (
                    <div className="dashboard-section-v2">
                        <div className="stats-grid">
                            <div className="stat-card glass">
                                <span className="stat-label">Total Destinations</span>
                                <span className="stat-value">{destinations.length}</span>
                                <span className="stat-trend">↑ 12% from last month</span>
                            </div>
                            <div className="stat-card glass">
                                <span className="stat-label">Live Offers</span>
                                <span className="stat-value">{offers.length}</span>
                                <span className="stat-trend">⚡ {offers.filter(o => new Date(o.validUntil) > new Date()).length} Active</span>
                            </div>
                            <div className="stat-card glass">
                                <span className="stat-label">Pending Reviews</span>
                                <span className="stat-value">8</span>
                                <span className="stat-trend">Moderate now</span>
                            </div>
                        </div>

                        <div className="recent-activity-section">
                            <h2>Recent Activity</h2>
                            <div className="dashboard-grid">
                                {offers.slice(0, 3).map(offer => (
                                    <div key={offer._id} className="dashboard-card glass">
                                        <img src={offer.bannerImage} alt={offer.title} />
                                        <div className="card-content">
                                            <h3>{offer.title}</h3>
                                            <p className="price">{offer.discount}% Discount Live</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'destinations' && (
                    <div className="dashboard-section-v2">
                        <div className="section-header">
                            <h2>My Destinations</h2>
                            <button
                                className={`btn btn-primary ${!isPaid ? 'disabled' : ''}`}
                                onClick={() => isPaid && setShowDestinationForm(!showDestinationForm)}
                                disabled={!isPaid}
                            >
                                {showDestinationForm ? 'Cancel' : '+ New Destination'}
                            </button>
                        </div>

                        {showDestinationForm && (
                            <div className="dashboard-form glass animate-scale-in">
                                <div className="form-header">
                                    <h2>{editingDestination ? '📝 Update Destination' : '✨ Define New Journey'}</h2>
                                    <p>{editingDestination ? 'Refine the details of your existing travel package.' : 'Create a premium travel experience for your global explorers.'}</p>
                                </div>

                                <form onSubmit={handleDestinationSubmit}>
                                    <div className="form-section">
                                        <h3 className="section-title-small">📍 Basic Information</h3>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>🏷️ Destination Name</label>
                                                <input
                                                    type="text"
                                                    placeholder="e.g. Maldives Luxury Resort"
                                                    value={destinationForm.name}
                                                    onChange={(e) => setDestinationForm({ ...destinationForm, name: e.target.value })}
                                                    required
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>📍 Precise Location</label>
                                                <input
                                                    type="text"
                                                    placeholder="City, Country"
                                                    value={destinationForm.location}
                                                    onChange={(e) => setDestinationForm({ ...destinationForm, location: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label>📖 High-Level Description</label>
                                            <textarea
                                                placeholder="Describe the unique experiences and luxury of this destination..."
                                                value={destinationForm.description}
                                                onChange={(e) => setDestinationForm({ ...destinationForm, description: e.target.value })}
                                                required
                                                rows="3"
                                            />
                                        </div>
                                    </div>

                                    <div className="form-section">
                                        <h3 className="section-title-small">💰 Pricing & Classification</h3>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>💵 Base Price per Guest ($)</label>
                                                <input
                                                    type="number"
                                                    value={destinationForm.price}
                                                    onChange={(e) => setDestinationForm({ ...destinationForm, price: e.target.value })}
                                                    required
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>📂 Travel Category</label>
                                                <select
                                                    value={destinationForm.category}
                                                    onChange={(e) => setDestinationForm({ ...destinationForm, category: e.target.value })}
                                                    required
                                                    className={!destinationForm.category ? 'placeholder-active' : ''}
                                                >
                                                    <option value="" disabled hidden>Select experience type...</option>
                                                    <option value="Beach">🏖️ Beach & Coastal</option>
                                                    <option value="City">🏙️ Urban Explorer</option>
                                                    <option value="Mountain">⛰️ Mountain Retreat</option>
                                                    <option value="Adventure">🏃 High Adventure</option>
                                                    <option value="Culture">🏛️ Cultural Heritage</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-section">
                                        <h3 className="section-title-small">🖼️ Visual Experience</h3>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>🖼️ Card Thumbnail URL</label>
                                                <input
                                                    type="url"
                                                    placeholder="Main preview image (portrait/square)..."
                                                    value={destinationForm.image}
                                                    onChange={(e) => setDestinationForm({ ...destinationForm, image: e.target.value })}
                                                    required
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>🌆 Hero Backdrop URL</label>
                                                <input
                                                    type="url"
                                                    placeholder="Lid-width header image (landscape)..."
                                                    value={destinationForm.backdropImage}
                                                    onChange={(e) => setDestinationForm({ ...destinationForm, backdropImage: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-actions-extended">
                                        <button type="submit" className="btn btn-primary upgrade-link-btn">
                                            {editingDestination ? 'Apply Updates' : '🚢 Launch Destination'}
                                        </button>
                                        <button type="button" className="btn btn-secondary" onClick={resetDestinationForm}>
                                            Discard Changes
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        <div className="dashboard-grid">
                            {destinations.map(dest => (
                                <div key={dest._id} className="dashboard-card management-style animate-scale-in">
                                    <div className="card-image-wrapper">
                                        <img src={dest.image} alt={dest.name} />
                                        <div className="card-overlay">
                                            <div className="price-tag-v2">${dest.price}</div>
                                        </div>
                                        <span className="card-badge glass">
                                            {dest.category === 'Beach' && '🏝️ '}
                                            {dest.category === 'City' && '🏙️ '}
                                            {dest.category === 'Mountain' && '⛰️ '}
                                            {dest.category === 'Adventure' && '🏃 '}
                                            {dest.category === 'Culture' && '🏛️ '}
                                            {dest.category}
                                        </span>
                                    </div>
                                    <div className="card-content">
                                        <div className="card-meta">
                                            <h3>{dest.name}</h3>
                                            <p className="location">📍 {dest.location}</p>
                                        </div>

                                        <p className="card-description-scroll">{dest.description}</p>

                                        <div className="card-stats-row">
                                            <div className="stat-item">
                                                <span className="stat-item-label">Rating</span>
                                                <span className="stat-item-value">⭐ {dest.rating || '4.5'}</span>
                                            </div>
                                            <div className="stat-item">
                                                <span className="stat-item-label">Duration</span>
                                                <span className="stat-item-value">⏳ {dest.duration || 3} Days</span>
                                            </div>
                                        </div>

                                        <div className="card-actions-console">
                                            <button
                                                className={`btn-small btn-primary ${!isPaid ? 'disabled' : ''}`}
                                                onClick={() => isPaid && handleEditDestination(dest)}
                                                disabled={!isPaid}
                                            >
                                                ✏️ Edit
                                            </button>
                                            <button
                                                className={`btn-small btn-danger ${!isPaid ? 'disabled' : ''}`}
                                                onClick={() => isPaid && handleDeleteDestination(dest._id)}
                                                disabled={!isPaid}
                                            >
                                                🗑️ Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'offers' && (
                    <div className="dashboard-section-v2">
                        <div className="section-header">
                            <h2>Offers & Promotions</h2>
                            <button
                                className={`btn btn-secondary ${!isPaid ? 'disabled' : ''}`}
                                onClick={() => isPaid && setShowOfferForm(!showOfferForm)}
                                disabled={!isPaid}
                            >
                                {showOfferForm ? 'Cancel' : '+ New Promotion'}
                            </button>
                        </div>

                        {showOfferForm && (
                            <div className="dashboard-form glass animate-scale-in">
                                <div className="form-header">
                                    <h2>{editingOffer ? '🏷️ Refine Promotion' : '🚀 Launch New Deal'}</h2>
                                    <p>Increase bookings by offering exclusive, limited-time discounts on your premier destinations.</p>
                                </div>

                                <form onSubmit={handleOfferSubmit} className="minimalist-offer-form">
                                    <div className="form-section">
                                        <h3 className="section-title-small">🎯 Target Campaign</h3>
                                        <div className="form-group">
                                            <label>🌍 Select Destination</label>
                                            <select
                                                value={selectedDestinationForOffer?._id || selectedDestinationForOffer?.id || ''}
                                                onChange={(e) => {
                                                    const dest = destinations.find(d => String(d._id || d.id) === String(e.target.value));
                                                    setSelectedDestinationForOffer(dest);
                                                    if (dest) {
                                                        setOfferForm(prev => ({
                                                            ...prev,
                                                            bannerImage: dest.backdropImage || dest.image
                                                        }));
                                                    }
                                                }}
                                                required
                                                className={!selectedDestinationForOffer ? 'placeholder-active' : ''}
                                            >
                                                <option value="" disabled hidden>Choose a destination for this deal...</option>
                                                {destinations.map(dest => (
                                                    <option key={dest._id || dest.id} value={dest._id || dest.id}>
                                                        {dest.name} ({dest.location})
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="form-section">
                                        <h3 className="section-title-small">⚡ Offer Details</h3>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>💰 Discount Magnitude (%)</label>
                                                <div className="input-with-label">
                                                    <input
                                                        type="number"
                                                        min="1"
                                                        max="100"
                                                        placeholder="e.g. 25"
                                                        value={offerForm.discountValue}
                                                        onChange={(e) => setOfferForm({ ...offerForm, discountValue: e.target.value })}
                                                        required
                                                    />
                                                    <span className="input-suffix">%</span>
                                                </div>
                                            </div>
                                            <div className="form-group">
                                                <label>🕒 Campaign Duration (Days)</label>
                                                <div className="input-with-label">
                                                    <input
                                                        type="number"
                                                        min="1"
                                                        placeholder="30"
                                                        value={offerForm.duration || 30}
                                                        onChange={(e) => setOfferForm({ ...offerForm, duration: e.target.value })}
                                                        required
                                                    />
                                                    <span className="input-suffix">Days</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label>📢 Marketing Backdrop (Image URL)</label>
                                            <input
                                                type="url"
                                                placeholder="Custom promotional banner or leave for default..."
                                                value={offerForm.bannerImage}
                                                onChange={(e) => setOfferForm({ ...offerForm, bannerImage: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="form-actions-extended">
                                        <button type="submit" className="btn btn-primary upgrade-link-btn">
                                            {editingOffer ? '🏷️ Apply Updates' : '🚀 Launch Campaign'}
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-secondary"
                                            onClick={() => {
                                                resetOfferForm();
                                            }}
                                        >
                                            Discard
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        <div className="offers-grid-v2">
                            {offers.map(offer => {
                                const isExpired = new Date(offer.validUntil) < new Date();
                                return (
                                    <div key={offer._id} className={`promotion-card glass ${isExpired ? 'expired' : ''}`}>
                                        <div className="promo-banner">
                                            <img src={offer.bannerImage || offer.destinationId?.image} alt={offer.title} />
                                            <div className="promo-badge-large">{offer.discount}% OFF</div>
                                        </div>
                                        <div className="promo-content">
                                            <div className="promo-meta">
                                                <h3>{offer.destinationId?.name || 'Unknown Destination'}</h3>
                                                <p className="promo-title">{offer.title}</p>
                                            </div>
                                            <div className="promo-stats">
                                                <div className="p-stat">
                                                    <span className="p-label">STATUS</span>
                                                    <span className={`p-value ${isExpired ? 'status-expired' : 'status-active'}`}>
                                                        {isExpired ? '⏹️ EXPIRED' : '⚡ ACTIVE'}
                                                    </span>
                                                </div>
                                                <div className="p-stat">
                                                    <span className="p-label">VALID UNTIL</span>
                                                    <span className="p-value">📅 {new Date(offer.validUntil).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                            <div className="card-actions-console">
                                                <button className="btn-small btn-primary" onClick={() => handleEditOffer(offer)}>✏️ Edit</button>
                                                <button className="btn-small btn-danger" onClick={() => handleDeleteOffer(offer._id)}>🗑️ Delete</button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {activeTab === 'managers' && isAdmin && (
                    <div className="dashboard-section-v2">
                        <div className="section-header">
                            <h2>Manager Governance</h2>
                            <p>Monitor platform activity, listing counts, and payment status across all registered managers.</p>
                        </div>

                        {!selectedManagerDetails ? (
                            <div className="managers-overview animate-scale-in">
                                <div className="admin-table-wrapper glass">
                                    <table className="admin-table">
                                        <thead>
                                            <tr>
                                                <th>Manager</th>
                                                <th>Email</th>
                                                <th>Status</th>
                                                <th>Listings</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {managers.map(mgr => (
                                                <tr key={mgr._id}>
                                                    <td>
                                                        <div className="mgr-cell">
                                                            <span className="mgr-avatar">👤</span>
                                                            {mgr.username}
                                                        </div>
                                                    </td>
                                                    <td>{mgr.email}</td>
                                                    <td>
                                                        <span className={`badge ${mgr.isPaidManager ? 'badge-paid' : 'badge-unpaid'}`}>
                                                            {mgr.isPaidManager ? '💎 PAID' : '⏳ UNPAID'}
                                                        </span>
                                                    </td>
                                                    <td>{mgr.destinationCount} Destinations</td>
                                                    <td>
                                                        <button
                                                            className="btn-small btn-secondary"
                                                            onClick={() => fetchManagerDetails(mgr._id)}
                                                        >
                                                            🔍 View Audit
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                            {managers.length === 0 && (
                                                <tr>
                                                    <td colSpan="5" className="empty-table">No managers registered yet.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        ) : (
                            <div className="manager-drill-down animate-scale-in">
                                <button className="btn btn-secondary back-btn" onClick={() => setSelectedManagerDetails(null)}>
                                    ⬅️ Back to Managers
                                </button>

                                <div className="audit-header glass">
                                    <div className="audit-manager-info">
                                        <h2>Audit Report: {selectedManagerDetails.manager.username}</h2>
                                        <p>{selectedManagerDetails.manager.email} • {selectedManagerDetails.manager.isPaidManager ? 'Premium Partner' : 'Standard Account'}</p>
                                    </div>
                                    <div className="audit-stats">
                                        <div className="a-stat">
                                            <span className="a-label">Revenue</span>
                                            <span className="a-value">${selectedManagerDetails.stats.totalRevenue.toLocaleString()}</span>
                                        </div>
                                        <div className="a-stat">
                                            <span className="a-label">Bookings</span>
                                            <span className="a-value">{selectedManagerDetails.stats.bookingCount}</span>
                                        </div>
                                        <div className="a-stat">
                                            <span className="a-label">Active Deals</span>
                                            <span className="a-value">{selectedManagerDetails.stats.offerCount}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="audit-sections">
                                    <div className="audit-column">
                                        <h3>🌍 Hosted Destinations ({selectedManagerDetails.destinations.length})</h3>
                                        <div className="audit-list glass">
                                            {selectedManagerDetails.destinations.map(dest => (
                                                <div key={dest.id} className="audit-item">
                                                    <img src={dest.image} alt="" className="audit-thumb" />
                                                    <div className="audit-item-info">
                                                        <p className="primary">{dest.name}</p>
                                                        <div className="secondary">
                                                            <span>📍 {dest.location}</span>
                                                            <span className="audit-badge-mini">💰 ${dest.price}</span>
                                                            {dest.category && <span className="audit-badge-mini">🏷️ {dest.category}</span>}
                                                            <span className="audit-badge-mini">⭐️ {dest.rating || '4.5'}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                            {selectedManagerDetails.destinations.length === 0 && <p className="empty-msg">No destinations listed.</p>}
                                        </div>
                                    </div>

                                    <div className="audit-column">
                                        <h3>🏷️ Flash Offers ({selectedManagerDetails.offers.length})</h3>
                                        <div className="audit-list glass">
                                            {selectedManagerDetails.offers.map(offer => (
                                                <div key={offer.id} className="audit-item">
                                                    <div className="audit-discount">-{offer.discount}%</div>
                                                    <div className="audit-item-info">
                                                        <p className="primary">{offer.title}</p>
                                                        <p className="secondary">Expires: {new Date(offer.validUntil).toLocaleDateString()}</p>
                                                    </div>
                                                </div>
                                            ))}
                                            {selectedManagerDetails.offers.length === 0 && <p className="empty-msg">No active offers.</p>}
                                        </div>
                                    </div>

                                    <div className="audit-column">
                                        <h3>📅 Recent Bookings ({selectedManagerDetails.bookings.length})</h3>
                                        <div className="audit-list glass">
                                            {selectedManagerDetails.bookings.map(booking => (
                                                <div key={booking.id} className="audit-item">
                                                    <div className="audit-status-dot confirmed"></div>
                                                    <div className="audit-item-info">
                                                        <p className="primary">{booking.guestName}</p>
                                                        <p className="secondary">${booking.totalPrice} • {booking.status.toUpperCase()}</p>
                                                    </div>
                                                </div>
                                            ))}
                                            {selectedManagerDetails.bookings.length === 0 && <p className="empty-msg">No sales recorded.</p>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}

export default ManagerDashboard;

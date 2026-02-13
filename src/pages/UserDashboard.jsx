import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './UserDashboard.css';

function UserDashboard() {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const [activeTab, setActiveTab] = useState('upcoming');

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const response = await api.get('/bookings/my-bookings');
            setBookings(response.data);
        } catch (error) {
            console.error('Error fetching bookings:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCancelBooking = async (booking) => {
        const checkInDate = new Date(booking.checkIn);
        const now = new Date();
        const diffInMs = checkInDate - now;
        const diffInHours = diffInMs / (1000 * 60 * 60);

        if (diffInHours < 48) {
            alert('Cancellation is not possible. Trips can only be cancelled at least 48 hours before the journey starts.');
            return;
        }

        if (window.confirm('Are you sure you want to cancel this booking?')) {
            try {
                await api.put(`/bookings/${booking._id}/cancel`);
                fetchBookings(); // Refresh to move to history
            } catch (error) {
                alert('Error cancelling booking');
            }
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed': return 'var(--success)';
            case 'pending': return 'var(--warning)'; // Changed to warning color
            case 'cancelled': return 'var(--error)';
            case 'completed': return 'var(--info)';
            default: return 'var(--text-secondary)';
        }
    };

    // Filter bookings safely
    const upcomingBookings = Array.isArray(bookings) ? bookings.filter(b =>
        b && (b.status === 'confirmed' || b.status === 'pending') &&
        new Date(b.checkOut || Date.now()) >= new Date()
    ) : [];

    const historyBookings = Array.isArray(bookings) ? bookings.filter(b =>
        b && (b.status === 'cancelled' ||
            b.status === 'completed' ||
            (b.status !== 'cancelled' && new Date(b.checkOut || 0) < new Date()))
    ) : [];

    const displayedBookings = activeTab === 'upcoming' ? upcomingBookings : historyBookings;

    if (loading) {
        return (
            <div className="user-dashboard" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="dashboard-loading" style={{ color: 'white', fontSize: '1.5rem' }}>
                    Loading your adventures...
                </div>
            </div>
        );
    }

    return (
        <div className="user-dashboard">
            <div className="dashboard-container">
                {/* Header Section */}
                <header className="dashboard-header animate-fade-in">
                    <h1>My Journeys</h1>
                    <div className="welcome-text">
                        Welcome back, <span>{user?.username || 'Traveler'}</span>
                    </div>
                </header>

                {/* Centered Pill Navigation */}
                <nav className="dashboard-nav-center animate-fade-in">
                    <button
                        className={`nav-pill ${activeTab === 'upcoming' ? 'active' : ''}`}
                        onClick={() => setActiveTab('upcoming')}
                    >
                        <span className="pill-icon">🚀</span>
                        <span className="pill-text">Upcoming Journeys</span>
                    </button>
                    <button
                        className={`nav-pill ${activeTab === 'history' ? 'active' : ''}`}
                        onClick={() => setActiveTab('history')}
                    >
                        <span className="pill-icon">📜</span>
                        <span className="pill-text">Travel History</span>
                    </button>
                </nav>

                {/* Main Activity Area */}
                <main className="dashboard-content-main animate-fade-in">
                    {!Array.isArray(displayedBookings) || displayedBookings.length === 0 ? (
                        <div className="empty-state glass animate-scale-in">
                            <div className="empty-icon">🌍</div>
                            <h2>{activeTab === 'upcoming' ? 'No Upcoming Trips' : 'No Booking History'}</h2>
                            <p>
                                {activeTab === 'upcoming'
                                    ? "You don't have any active bookings. Time to plan your next adventure!"
                                    : "You haven't completed any trips yet. Your travel history will appear here."}
                            </p>
                            {activeTab === 'upcoming' && (
                                <a href="/" className="btn btn-primary">Explore Destinations</a>
                            )}
                        </div>
                    ) : (
                        <div className="booking-grid-enhanced">
                            {displayedBookings.map((booking, index) => (
                                <div
                                    key={booking?._id || index}
                                    className="boarding-pass-card animate-scale-in"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    <div className="pass-main">
                                        <div className="pass-image-wrapper">
                                            <img
                                                src={booking?.destinationId?.image || 'https://via.placeholder.com/200'}
                                                alt={booking?.destinationId?.name || 'Destination'}
                                                className="pass-image"
                                            />
                                            <div className="pass-badge">TRAVEL PASS</div>
                                        </div>

                                        <div className="pass-content">
                                            <div className="pass-header">
                                                <div className="pass-title-group">
                                                    <span className="pass-label">DESTINATION</span>
                                                    <h3>{booking?.destinationId?.name || 'Unknown Destination'}</h3>
                                                </div>
                                                <div className="pass-ticket-info">
                                                    <span className="pass-label">PASS NO</span>
                                                    <span className="pass-value">#JET-{booking?._id?.toString().slice(-6).toUpperCase() || 'XXXXXX'}</span>
                                                </div>
                                            </div>

                                            <div className="pass-grid">
                                                <div className="pass-info-item">
                                                    <span className="pass-label">CHECK-IN</span>
                                                    <span className="pass-value">
                                                        {booking?.checkIn ? new Date(booking.checkIn).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }) : 'TBD'}
                                                    </span>
                                                </div>
                                                <div className="pass-info-item">
                                                    <span className="pass-label">GUESTS</span>
                                                    <span className="pass-value">{booking?.guests || 0} PERSONS</span>
                                                </div>
                                                <div className="pass-info-item">
                                                    <span className="pass-label">LOCATION</span>
                                                    <span className="pass-value">{booking?.destinationId?.location || 'Remote'}</span>
                                                </div>
                                            </div>

                                            <div className="pass-qr-area">
                                                <div className="qr-container">
                                                    <img
                                                        src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=PASS:${booking?._id || 'UNKNOWN'}&bgcolor=ffffff&color=000000`}
                                                        alt="Booking QR Code"
                                                        className="qr-code-image"
                                                    />
                                                </div>
                                                <div className="qr-text">
                                                    <span>SCAN FOR DETAILS</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pass-divider">
                                        <div className="notch top"></div>
                                        <div className="dotted-line"></div>
                                        <div className="notch bottom"></div>
                                    </div>

                                    <div className="pass-stub">
                                        <div className="stub-header">
                                            <span className="pass-label">STATUS</span>
                                            <span className={`status-tag ${booking?.status || activeTab}`}>
                                                {(booking?.status || 'confirmed').toUpperCase()}
                                            </span>
                                        </div>

                                        <div className="stub-price">
                                            <span className="pass-label">TOTAL PAID</span>
                                            <span className="price-value">${booking?.totalPrice || booking?.destinationId?.price || 0}</span>
                                        </div>

                                        {activeTab === 'upcoming' && booking?.status !== 'cancelled' && (
                                            (() => {
                                                const checkInDate = new Date(booking.checkIn);
                                                const now = new Date();
                                                const diffInMs = checkInDate - now;
                                                const diffInHours = diffInMs / (1000 * 60 * 60);

                                                return diffInHours >= 48 ? (
                                                    <button
                                                        className="pass-cancel-btn"
                                                        onClick={() => handleCancelBooking(booking)}
                                                        title="Cancel Journey"
                                                    >
                                                        CANCEL
                                                    </button>
                                                ) : (
                                                    <div className="policy-lock-hint" style={{ fontSize: '10px', color: '#FF4D4D', marginTop: 'auto', textAlign: 'center', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                                        cancellation time exceeded
                                                    </div>
                                                );
                                            })()
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

export default UserDashboard;

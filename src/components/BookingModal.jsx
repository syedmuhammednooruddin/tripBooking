import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './BookingModal.css';

function BookingModal({ isOpen, onClose, destination }) {
    const { isAuthenticated, user } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: user?.username || '',
        email: user?.email || '',
        phone: '',
        checkIn: '',
        checkOut: '',
        guests: '2',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [agreedToPolicy, setAgreedToPolicy] = useState(false);
    const [userBookings, setUserBookings] = useState([]);
    const [conflict, setConflict] = useState(null);
    const [resolution, setResolution] = useState(''); // 'someone_else' or 'replace'

    useEffect(() => {
        if (isOpen) {
            // Check if user is authenticated
            if (!isAuthenticated) {
                alert('Please login to book a trip');
                navigate('/login');
                onClose();
                return;
            }

            // Pre-fill user data if available
            if (user) {
                setFormData(prev => ({
                    ...prev,
                    name: user.username || '',
                    email: user.email || '',
                }));
            }

            // Fetch user bookings for overlap check
            const fetchBookings = async () => {
                try {
                    const response = await api.get('/bookings/my-bookings');
                    setUserBookings(response.data || []);
                } catch (error) {
                    console.error('Error fetching bookings:', error);
                }
            };
            fetchBookings();

            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
            setAgreedToPolicy(false); // Reset checkbox on close
            setConflict(null);
            setResolution('');
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, isAuthenticated, navigate, onClose, user]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const updates = { [name]: value };

            // Auto-calculate check-out if check-in changes
            let currentCheckIn = name === 'checkIn' ? value : prev.checkIn;
            let currentCheckOut = prev.checkOut;

            if (name === 'checkIn' && value && destination?.duration) {
                const checkInDate = new Date(value);
                const checkOutDate = new Date(checkInDate);
                checkOutDate.setDate(checkInDate.getDate() + destination.duration);
                updates.checkOut = checkOutDate.toISOString().split('T')[0];
                currentCheckOut = updates.checkOut;
            }

            // Overlap Detection Logic
            if (currentCheckIn && currentCheckOut) {
                const start = new Date(currentCheckIn);
                const end = new Date(currentCheckOut);

                const conflicting = userBookings.find(b => {
                    if (b.status === 'cancelled') return false;
                    const bStart = new Date(b.checkIn);
                    const bEnd = new Date(b.checkOut);
                    // Overlap if (StartA <= EndB) and (EndA >= StartB)
                    return (start <= bEnd && end >= bStart);
                });

                if (conflicting) {
                    setConflict(conflicting);
                } else {
                    setConflict(null);
                    setResolution('');
                }
            }

            return { ...prev, ...updates };
        });
    };

    const getPriceDetails = () => {
        if (!destination) return { price: 0, total: 0, discount: 0 };

        const offers = destination.offers || [];
        const activeOffer = offers.length > 0 ? offers[0] : null;
        const originalPrice = Number(destination.price);
        const pricePerPerson = activeOffer
            ? originalPrice * (1 - activeOffer.discount / 100)
            : originalPrice;

        return {
            originalPrice,
            pricePerPerson,
            total: pricePerPerson * Number(formData.guests),
            activeOffer
        };
    };

    const priceDetails = getPriceDetails();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!agreedToPolicy) {
            alert('Please agree to the cancellation policy to proceed.');
            return;
        }

        // Conflict Resolution Check
        if (conflict && !resolution) {
            alert('Please select how you want to resolve the scheduling conflict.');
            return;
        }

        setIsSubmitting(true);

        try {
            // Handle Automatic Cancellation if requested
            if (conflict && resolution === 'replace') {
                await api.put(`/bookings/${conflict._id}/cancel`);
            }
            const bookingData = {
                destinationId: destination._id,
                guestName: formData.name,
                email: formData.email,
                phone: formData.phone,
                checkIn: formData.checkIn,
                checkOut: formData.checkOut,
                guests: Number(formData.guests),
                totalPrice: priceDetails.total,
                specialRequests: formData.message,
            };

            await api.post('/bookings', bookingData);

            navigate('/dashboard'); // Redirect to My Bookings

            setFormData({
                name: user?.username || '',
                email: user?.email || '',
                phone: '',
                checkIn: '',
                checkOut: '',
                guests: '2',
                message: ''
            });
            onClose();
        } catch (error) {
            alert(error.response?.data?.message || 'Booking failed. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    if (!isOpen) return null;
    if (isOpen && !destination) return null; // Defensive check

    const formatDate = (dateString) => {
        try {
            if (!dateString) return '';
            const date = new Date(dateString);
            if (isNaN(date.getTime())) return '';
            return date.toLocaleDateString();
        } catch (e) {
            return '';
        }
    };

    return (
        <div className="modal-overlay" onClick={handleOverlayClick}>
            <div className="modal-content glass animate-scale-in">
                <button
                    className="modal-close"
                    onClick={onClose}
                    aria-label="Close modal"
                >
                    ✕
                </button>

                <div className="modal-header">
                    <h2 className="modal-title">Book Your Trip</h2>
                    {destination && (
                        <p className="modal-destination">
                            📍 {destination.name}
                        </p>
                    )}
                </div>

                <form className="booking-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                        <div className="form-field">
                            <label htmlFor="name" className="form-label">Full Name *</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className="form-input"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label htmlFor="email" className="form-label">Email *</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className="form-input"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-field">
                        <label htmlFor="phone" className="form-label">Phone Number *</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            className="form-input"
                            placeholder="+1 (555) 123-4567"
                            value={formData.phone}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-field">
                            <label htmlFor="checkIn" className="form-label">Check-in Date *</label>
                            <input
                                type="date"
                                id="checkIn"
                                name="checkIn"
                                className="form-input"
                                value={formData.checkIn}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label className="form-label">Duration</label>
                            <div className="form-input readonly-field">
                                🕒 {destination?.duration || 3} Days Package
                            </div>
                        </div>
                    </div>

                    {formData.checkOut && (
                        <div className="form-field">
                            <label className="form-label">Check-out Date (Auto-calculated)</label>
                            <div className="form-input readonly-field">
                                📅 {formatDate(formData.checkOut)}
                            </div>
                        </div>
                    )}

                    <div className="form-field">
                        <label htmlFor="guests" className="form-label">Number of Guests *</label>
                        <input
                            type="number"
                            id="guests"
                            name="guests"
                            className="form-input"
                            min="1"
                            value={formData.guests}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div className="form-field">
                        <label htmlFor="message" className="form-label">Special Requests (Optional)</label>
                        <textarea
                            id="message"
                            name="message"
                            className="form-input form-textarea"
                            placeholder="Any special requirements or preferences..."
                            rows="4"
                            value={formData.message}
                            onChange={handleInputChange}
                        ></textarea>
                    </div>

                    {/* Conflict Resolution Section */}
                    {conflict && (
                        <div className="conflict-warning animate-scale-in">
                            <div className="conflict-header">
                                <span className="warning-icon">⚠️</span>
                                <div className="warning-content">
                                    <h4>Schedule Conflict Detected</h4>
                                    <p>You already have a trip to <strong>{conflict.destinationId?.name}</strong> during these dates ({new Date(conflict.checkIn).toLocaleDateString()} - {new Date(conflict.checkOut).toLocaleDateString()}).</p>
                                </div>
                            </div>

                            <div className="resolution-options">
                                <label className={`res-option ${resolution === 'someone_else' ? 'selected' : ''}`}>
                                    <input
                                        type="radio"
                                        name="resolution"
                                        value="someone_else"
                                        checked={resolution === 'someone_else'}
                                        onChange={(e) => setResolution(e.target.value)}
                                    />
                                    <div className="res-details">
                                        <span className="res-title">I'm booking for someone else</span>
                                        <span className="res-desc">Proceed with both bookings.</span>
                                    </div>
                                </label>

                                {(() => {
                                    const checkInDate = new Date(conflict.checkIn);
                                    const now = new Date();
                                    const diffInHours = (checkInDate - now) / (1000 * 60 * 60);
                                    const canCancel = diffInHours >= 48;

                                    return (
                                        <label className={`res-option ${resolution === 'replace' ? 'selected' : ''} ${!canCancel ? 'disabled' : ''}`}>
                                            <input
                                                type="radio"
                                                name="resolution"
                                                value="replace"
                                                disabled={!canCancel}
                                                checked={resolution === 'replace'}
                                                onChange={(e) => setResolution(e.target.value)}
                                            />
                                            <div className="res-details">
                                                <span className="res-title">Cancel previous & rebook</span>
                                                <span className="res-desc">
                                                    {canCancel
                                                        ? 'Automatically cancel the conflicting trip.'
                                                        : 'Cannot cancel (within 48h policy).'}
                                                </span>
                                            </div>
                                        </label>
                                    );
                                })()}
                            </div>
                        </div>
                    )}

                    <div className="price-breakdown glass">
                        <div className="breakdown-row">
                            <span>Price per person</span>
                            <span>${priceDetails.pricePerPerson.toFixed(2)}</span>
                        </div>
                        <div className="breakdown-row">
                            <span>Guests</span>
                            <span>x {formData.guests}</span>
                        </div>
                        <div className="breakdown-total">
                            <span>Total Price</span>
                            <span className="total-amount">${priceDetails.total.toFixed(2)}</span>
                        </div>
                        {priceDetails.activeOffer && (
                            <div className="breakdown-note">
                                <span className="offer-tag">🏷️ {priceDetails.activeOffer.discount}% Discount Applied</span>
                            </div>
                        )}
                        <div className="policy-note">
                            <span className="policy-icon">🛡️</span>
                            <span className="policy-text"><strong>Cancellation Policy:</strong> Possible only at least 2 days (48 hours) before the journey.</span>
                        </div>
                    </div>

                    <div className="policy-agreement-row">
                        <label className="agreement-checkbox">
                            <input
                                type="checkbox"
                                checked={agreedToPolicy}
                                onChange={(e) => setAgreedToPolicy(e.target.checked)}
                            />
                            <span className="checkbox-custom"></span>
                            <span className="agreement-text">I understand and agree to the 48-hour cancellation policy. *</span>
                        </label>
                    </div>

                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={onClose}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={isSubmitting || !agreedToPolicy}
                        >
                            {isSubmitting ? 'Submitting...' : `Confirm Booking ($${priceDetails.total.toFixed(2)})`}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default BookingModal;

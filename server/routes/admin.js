const express = require('express');
const router = express.Router();
const { User, Destination, Offer, Booking } = require('../models');
const { protect } = require('../middleware/auth');
const { checkRole } = require('../middleware/roleCheck');

// @route   GET /api/admin/managers
// @desc    Get all managers with their destination counts
// @access  Private (Admin only)
router.get('/managers', protect, checkRole('admin'), async (req, res) => {
    try {
        const managers = await User.findAll({
            where: { role: 'manager' },
            attributes: { exclude: ['password'] },
            include: [{
                model: Destination,
                as: 'destinations',
                attributes: ['id']
            }]
        });

        const managersWithCounts = managers.map(manager => {
            const data = manager.toJSON();
            data._id = data.id; // Compatibility
            data.destinationCount = data.destinations ? data.destinations.length : 0;
            delete data.destinations;
            return data;
        });

        res.json(managersWithCounts);
    } catch (error) {
        console.error('Error fetching managers:', error);
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/admin/managers/:id/details
// @desc    Get detailed activity report for a specific manager
// @access  Private (Admin only)
router.get('/managers/:id/details', protect, checkRole('admin'), async (req, res) => {
    try {
        const manager = await User.findByPk(req.params.id, {
            attributes: { exclude: ['password'] }
        });

        if (!manager) {
            return res.status(404).json({ message: 'Manager not found' });
        }

        // Get destinations for this manager
        const destinations = await Destination.findAll({
            where: { managerId: manager.id }
        });

        const destIds = destinations.map(d => d.id);

        // Get offers and bookings associated with those destinations
        const [offers, bookings] = await Promise.all([
            Offer.findAll({
                where: { destinationId: destIds }
            }),
            Booking.findAll({
                where: { destinationId: destIds }
            })
        ]);

        res.json({
            manager: { ...manager.toJSON(), _id: manager.id },
            destinations,
            offers,
            bookings,
            stats: {
                totalRevenue: bookings.reduce((sum, b) => sum + Number(b.totalPrice), 0),
                bookingCount: bookings.length,
                offerCount: offers.length,
                destinationCount: destinations.length
            }
        });
    } catch (error) {
        console.error('Error fetching manager details:', error);
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

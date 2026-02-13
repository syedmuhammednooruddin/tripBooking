const express = require('express');
const router = express.Router();
const { Booking, Destination } = require('../models');
const { protect } = require('../middleware/auth');

// @route   POST /api/bookings
// @desc    Create new booking
// @access  Private (User must be logged in)
router.post('/', protect, async (req, res) => {
    try {

        const booking = await Booking.create({
            ...req.body,
            userId: req.user.id,
        });

        const data = booking.toJSON();
        data._id = data.id;

        res.status(201).json(data);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   GET /api/bookings/my-bookings
// @desc    Get current user's bookings
// @access  Private
router.get('/my-bookings', protect, async (req, res) => {
    try {
        const bookings = await Booking.findAll({
            where: { userId: req.user.id },
            include: [{
                model: Destination,
                as: 'destination'
            }],
            order: [['createdAt', 'DESC']]
        });

        const formattedBookings = bookings.map(b => {
            const data = b.toJSON();
            data._id = data.id;
            if (data.destination) {
                data.destinationId = data.destination;
                data.destinationId._id = data.destination.id;
            }
            return data;
        });

        res.json(formattedBookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/bookings/:id
// @desc    Get single booking
// @access  Private
router.get('/:id', protect, async (req, res) => {
    try {
        const booking = await Booking.findByPk(req.params.id, {
            include: [{
                model: Destination,
                as: 'destination'
            }]
        });

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Check if user owns this booking or is admin
        if (booking.userId !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized to view this booking' });
        }

        const data = booking.toJSON();
        data._id = data.id;
        if (data.destination) {
            data.destinationId = data.destination;
            data.destinationId._id = data.destination.id;
        }

        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   PUT /api/bookings/:id/cancel
// @desc    Cancel booking
// @access  Private
router.put('/:id/cancel', protect, async (req, res) => {
    try {
        const booking = await Booking.findByPk(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Check if user owns this booking
        if (booking.userId !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to cancel this booking' });
        }

        await booking.update({ status: 'cancelled' });

        const data = booking.toJSON();
        data._id = data.id;

        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const { Offer, Destination } = require('../models');
const { protect } = require('../middleware/auth');
const { checkRole } = require('../middleware/roleCheck');
const { checkPaymentStatus } = require('../middleware/manager');
const { Op } = require('sequelize');

// @route   GET /api/offers
// @desc    Get all active offers
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { managerId } = req.query;
        let where = {
            isActive: true,
            validUntil: { [Op.gte]: new Date() }
        };

        const offers = await Offer.findAll({
            where,
            include: [{
                model: Destination,
                as: 'destination',
                where: managerId ? { managerId } : null
            }],
            order: [['createdAt', 'DESC']]
        });

        // Add _id for frontend compatibility
        const formattedOffers = offers.map(offer => {
            const data = offer.toJSON();
            data._id = data.id;
            if (data.destination) {
                data.destinationId = data.destination;
                data.destinationId._id = data.destination.id;
            }
            return data;
        });

        res.json(formattedOffers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/offers
// @desc    Create new offer
// @access  Private (Paid Manager/Admin only)
router.post('/', protect, checkRole('manager', 'admin'), checkPaymentStatus, async (req, res) => {
    try {
        const offer = await Offer.create(req.body);
        const data = offer.toJSON();
        data._id = data.id;
        res.status(201).json(data);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   PUT /api/offers/:id
// @desc    Update offer
// @access  Private (Paid Manager/Admin only)
router.put('/:id', protect, checkRole('manager', 'admin'), checkPaymentStatus, async (req, res) => {
    try {
        const offer = await Offer.findByPk(req.params.id);

        if (!offer) {
            return res.status(404).json({ message: 'Offer not found' });
        }

        await offer.update(req.body);
        const data = offer.toJSON();
        data._id = data.id;

        res.json(data);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   DELETE /api/offers/:id
// @desc    Delete offer
// @access  Private (Paid Manager/Admin only)
router.delete('/:id', protect, checkRole('manager', 'admin'), checkPaymentStatus, async (req, res) => {
    try {
        const offer = await Offer.findByPk(req.params.id);

        if (!offer) {
            return res.status(404).json({ message: 'Offer not found' });
        }

        await offer.destroy();
        res.json({ message: 'Offer removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

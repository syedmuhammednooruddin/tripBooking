const express = require('express');
const router = express.Router();
const { Destination, Offer, User } = require('../models');
const { protect } = require('../middleware/auth');
const { checkRole } = require('../middleware/roleCheck');
const { checkPaymentStatus } = require('../middleware/manager');
const { Op } = require('sequelize');

// @route   GET /api/destinations
// @desc    Get all destinations
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { search, minPrice, maxPrice, category, managerId } = req.query;

        let where = {};

        // Filter by manager if specified
        if (managerId) {
            where.managerId = managerId;
        }

        // Search by name or location
        if (search) {
            where[Op.or] = [
                { name: { [Op.like]: `%${search}%` } },
                { location: { [Op.like]: `%${search}%` } },
            ];
        }

        // Filter by price range
        if (minPrice || maxPrice) {
            where.price = {};
            if (minPrice) where.price[Op.gte] = Number(minPrice);
            if (maxPrice) where.price[Op.lte] = Number(maxPrice);
        }

        // Filter by category
        if (category) {
            where.category = category;
        }

        const destinations = await Destination.findAll({
            where,
            include: [
                {
                    model: Offer,
                    as: 'offers',
                    where: { isActive: true },
                    required: false
                }
            ],
            order: [['createdAt', 'DESC']]
        });

        // Add _id for frontend compatibility
        const formattedDestinations = destinations.map(dest => {
            const data = dest.toJSON();
            data._id = data.id;
            return data;
        });

        res.json(formattedDestinations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/destinations/:id
// @desc    Get single destination
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const destination = await Destination.findByPk(req.params.id, {
            include: [
                {
                    model: Offer,
                    as: 'offers',
                    where: { isActive: true },
                    required: false
                },
                {
                    model: User,
                    as: 'manager',
                    attributes: ['username', 'email']
                }
            ]
        });

        if (!destination) {
            return res.status(404).json({ message: 'Destination not found' });
        }

        const data = destination.toJSON();
        data._id = data.id;

        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/destinations
// @desc    Create new destination
// @access  Private (Paid Manager/Admin only)
router.post('/', protect, checkRole('manager', 'admin'), checkPaymentStatus, async (req, res) => {
    try {
        const destination = await Destination.create({
            ...req.body,
            managerId: req.user.id,
        });

        const data = destination.toJSON();
        data._id = data.id;

        res.status(201).json(data);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   PUT /api/destinations/:id
// @desc    Update destination
// @access  Private (Paid Manager/Admin only)
router.put('/:id', protect, checkRole('manager', 'admin'), checkPaymentStatus, async (req, res) => {
    try {
        const destination = await Destination.findByPk(req.params.id);

        if (!destination) {
            return res.status(404).json({ message: 'Destination not found' });
        }

        await destination.update(req.body);

        const data = destination.toJSON();
        data._id = data.id;

        res.json(data);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   DELETE /api/destinations/:id
// @desc    Delete destination
// @access  Private (Paid Manager/Admin only)
router.delete('/:id', protect, checkRole('manager', 'admin'), checkPaymentStatus, async (req, res) => {
    try {
        const destination = await Destination.findByPk(req.params.id);

        if (!destination) {
            return res.status(404).json({ message: 'Destination not found' });
        }

        await destination.destroy();
        res.json({ message: 'Destination removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

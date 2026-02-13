const checkPaymentStatus = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({ message: 'Not authorized' });
    }

    // Admins are exempt from payment restrictions
    if (req.user.role === 'admin') {
        return next();
    }

    if (req.user.role === 'manager' && !req.user.isPaidManager) {
        return res.status(403).json({
            message: 'Payment required. Please subscribe to add or manage travel packages.'
        });
    }

    next();
};

module.exports = { checkPaymentStatus };

const { sequelize } = require('../config/database');
const User = require('./User');
const Destination = require('./Destination');
const Offer = require('./Offer');
const Booking = require('./Booking');

// Define associations
User.hasMany(Destination, {
    foreignKey: 'managerId',
    as: 'destinations'
});

Destination.belongsTo(User, {
    foreignKey: 'managerId',
    as: 'manager'
});

Destination.hasMany(Offer, {
    foreignKey: 'destinationId',
    as: 'offers',
    onDelete: 'CASCADE'
});

Offer.belongsTo(Destination, {
    foreignKey: 'destinationId',
    as: 'destination'
});

User.hasMany(Booking, {
    foreignKey: 'userId',
    as: 'bookings'
});

Booking.belongsTo(User, {
    foreignKey: 'userId',
    as: 'user'
});

Destination.hasMany(Booking, {
    foreignKey: 'destinationId',
    as: 'bookings'
});

Booking.belongsTo(Destination, {
    foreignKey: 'destinationId',
    as: 'destination'
});

module.exports = {
    sequelize,
    User,
    Destination,
    Offer,
    Booking
};

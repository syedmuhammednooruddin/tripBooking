const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Destination = sequelize.define('Destination', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },
    location: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: {
            min: 0
        }
    },
    rating: {
        type: DataTypes.DECIMAL(2, 1),
        defaultValue: 4.5,
        validate: {
            min: 0,
            max: 5
        }
    },
    duration: {
        type: DataTypes.INTEGER,
        defaultValue: 3,
        validate: {
            min: 1
        }
    },
    image: {
        type: DataTypes.STRING(500),
        allowNull: false,
        validate: {
            isUrl: true
        }
    },
    backdropImage: {
        type: DataTypes.STRING(500),
        validate: {
            isUrl: true
        }
    },
    category: {
        type: DataTypes.ENUM('Beach', 'City', 'Mountain', 'Adventure', 'Culture', 'Luxury', 'Nature'),
        defaultValue: 'Beach'
    },
    features: {
        type: DataTypes.JSON,
        defaultValue: []
    },
    images: {
        type: DataTypes.JSON,
        defaultValue: []
    },
    managerId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'users',
            key: 'id'
        }
    }
}, {
    tableName: 'destinations',
    indexes: [
        {
            fields: ['category']
        },
        {
            fields: ['price']
        }
    ]
});

module.exports = Destination;

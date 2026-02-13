require('dotenv').config();
const { Destination } = require('./models');
const { sequelize } = require('./config/database');

async function checkImages() {
    try {
        const destinations = await Destination.findAll();
        console.log('--- DESTINATION IMAGES ---');
        destinations.forEach(dest => {
            console.log(`Name: ${dest.name}`);
            console.log(`Image: ${dest.image}`);
            console.log(`Backdrop: ${dest.backdropImage || 'None'}`);
            console.log('-------------------------');
        });
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

checkImages();

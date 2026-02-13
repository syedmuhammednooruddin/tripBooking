
require('dotenv').config();
const { sequelize } = require('./config/database');

async function updateDubai() {
    const img = 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&h=600&fit=crop';
    const back = 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1920&h=1080&fit=crop';

    try {
        await sequelize.query(`UPDATE Destinations SET image = ?, backdropImage = ? WHERE id = 9`, {
            replacements: [img, back]
        });
        console.log('Successfully updated Dubai Luxury images');
        process.exit(0);
    } catch (err) {
        console.error('Error updating Dubai:', err);
        process.exit(1);
    }
}

updateDubai();

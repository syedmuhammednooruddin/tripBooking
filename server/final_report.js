require('dotenv').config();
const { Destination } = require('./models');
const fs = require('fs');

async function report() {
    try {
        const destinations = await Destination.findAll();
        let content = 'DESTINATION IMAGE REPORT\n========================\n\n';
        destinations.forEach(d => {
            content += `NAME: ${d.name}\n`;
            content += `IMAGE: ${d.image}\n`;
            content += `BACKDROP: ${d.backdropImage}\n`;
            content += `------------------------\n`;
        });
        fs.writeFileSync('image_report.txt', content);
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}
report();

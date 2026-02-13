require('dotenv').config();
const { sequelize } = require('./config/database');

async function runQuery() {
    try {
        const [results] = await sequelize.query("SELECT name, image, backdropImage FROM Destinations");
        console.log(JSON.stringify(results, null, 2));
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

runQuery();

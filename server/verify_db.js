const dotenv = require('dotenv');
const { Sequelize } = require('sequelize');

dotenv.config({ path: './server/.env' });

const sequelize = new Sequelize(
    process.env.DB_NAME || 'tripmania',
    process.env.DB_USER || 'root',
    process.env.DB_PASSWORD || '',
    {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 3306,
        dialect: 'mysql',
        logging: false
    }
);

async function verify() {
    try {
        await sequelize.authenticate();
        console.log('✅ Connection has been established successfully.');

        const [results] = await sequelize.query("SELECT COUNT(*) as count FROM users");
        console.log(`✅ User count: ${results[0].count}`);

        const [admin] = await sequelize.query("SELECT * FROM users WHERE username = 'Admin'");
        if (admin.length > 0) {
            console.log('✅ Admin user exists.');
        } else {
            console.log('❌ Admin user NOT found.');
        }
    } catch (error) {
        console.error('❌ Unable to connect/query the database:');
        console.error(error.message);
        if (error.message.includes('Access denied')) {
            console.log('\n💡 TIP: It seems your MySQL root user requires a password. Please update DB_PASSWORD in server/.env');
        } else if (error.message.includes('getaddrinfo ENOTFOUND')) {
            console.log('\n💡 TIP: Check if DB_HOST is correct.');
        } else if (error.message.includes('connect ECONNREFUSED')) {
            console.log('\n💡 TIP: Ensure your MySQL server is running on port 3306.');
        } else if (error.message.includes("Table 'tripmania.users' doesn't exist")) {
            console.log('\n💡 TIP: Use node server/seed.js to create and populate the tables.');
        }
    } finally {
        await sequelize.close();
    }
}

verify();

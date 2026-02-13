const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config(); // Load from .env in the same directory

async function createDatabase() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        port: process.env.DB_PORT || 3306
    });

    try {
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'tripmania'}\`;`);
        console.log(`✅ Database "${process.env.DB_NAME || 'tripmania'}" created or already exists.`);
    } catch (error) {
        console.error('❌ Error creating database:', error.message);
    } finally {
        await connection.end();
    }
}

createDatabase();

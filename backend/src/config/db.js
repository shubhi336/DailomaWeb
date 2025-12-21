const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT, 10),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
});

pool.on('connect', () => {
    console.log('✅ PostgreSQL connected to database:', process.env.DB_NAME);
});

pool.on('error', (err) => {
    console.error('❌ Unexpected PostgreSQL error:', err.message);
    process.exit(1);
});

// Test connection on startup
const testConnection = async () => {
    try {
        const client = await pool.connect();
        console.log('✅ Database connection pool established successfully');
        client.release();
    } catch (err) {
        console.error('❌ Failed to connect to PostgreSQL:', err.message);
        console.error('   Check your .env DB credentials and ensure PostgreSQL is running');
        process.exit(1);
    }
};

module.exports = { pool, testConnection };

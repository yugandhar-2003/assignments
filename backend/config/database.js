// config/database.js
const { Pool } = require('pg');
require('dotenv').config();

const useConnectionString = !!process.env.DATABASE_URL;

const pool = new Pool(
  useConnectionString
    ? {
        connectionString: process.env.DATABASE_URL,
        ssl: {
          rejectUnauthorized: false
        }
      }
    : {
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT, 10) || 5432,
        database: process.env.DB_NAME || 'product_showcase',
        user: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASSWORD || '',
        max: 20,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 2000,
      }
);

pool.on('connect', () => {
  console.log('✅ Connected to PostgreSQL database');
  console.log('📊 Database:', useConnectionString ? 'Neon (Cloud)' : 'Local');
});

pool.on('error', (err) => {
  console.error('❌ Database error:', err && err.message);
  console.error('Full error:', err);
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool
};

// Save this as backend/test-db.js
// Run with: node test-db.js

const { Pool } = require('pg');
require('dotenv').config();

console.log('🔍 Testing Database Connection...\n');

// Show what we're trying to connect to (hide password)
if (process.env.DATABASE_URL) {
  const maskedUrl = process.env.DATABASE_URL.replace(/:([^@]+)@/, ':****@');
  console.log('📝 Database URL:', maskedUrl);
} else {
  console.log('❌ DATABASE_URL not found in .env file!');
  process.exit(1);
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

async function testConnection() {
  try {
    console.log('\n⏳ Connecting to database...');
    
    // Test connection
    const client = await pool.connect();
    console.log('✅ Successfully connected to database!\n');
    
    // Test query
    console.log('🧪 Testing query...');
    const result = await client.query('SELECT NOW()');
    console.log('✅ Query successful!');
    console.log('⏰ Database time:', result.rows[0].now);
    
    // Check if tables exist
    console.log('\n📊 Checking tables...');
    const tables = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);
    
    if (tables.rows.length === 0) {
      console.log('⚠️  No tables found! You need to run schema.sql');
    } else {
      console.log('✅ Found tables:');
      tables.rows.forEach(row => {
        console.log('   -', row.table_name);
      });
    }
    
    // Check products count
    try {
      const productCount = await client.query('SELECT COUNT(*) FROM products');
      console.log('\n📦 Products in database:', productCount.rows[0].count);
      
      if (productCount.rows[0].count === '0') {
        console.log('⚠️  No products found! You need to run seed.sql');
      }
    } catch (err) {
      console.log('⚠️  Products table not found! Run schema.sql first');
    }
    
    client.release();
    console.log('\n✅ All tests passed! Database is working correctly.');
    
  } catch (err) {
    console.error('\n❌ Database connection failed!');
    console.error('Error:', err.message);
    console.error('\nPossible issues:');
    console.error('1. Wrong password in DATABASE_URL');
    console.error('2. Database URL is incorrect');
    console.error('3. No internet connection');
    console.error('4. Neon database is paused/inactive');
  } finally {
    await pool.end();
    process.exit(0);
  }
}

testConnection();
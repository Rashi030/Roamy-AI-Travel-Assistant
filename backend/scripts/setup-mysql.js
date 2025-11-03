const mysql = require('mysql2/promise');
require('dotenv').config({ path: './config.env' });

const setupDatabase = async () => {
  let connection;
  
  try {
    console.log('🔧 Setting up MySQL database...');
    
    // Connect to MySQL server (without specifying database)
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      port: process.env.DB_PORT
    });

    console.log('✅ Connected to MySQL server');

    // Create database if it doesn't exist
    await connection.execute(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``);
    console.log(`✅ Database '${process.env.DB_NAME}' created or already exists`);

    console.log('🎉 MySQL setup completed successfully!');
    console.log('📝 Database configuration:');
    console.log(`   Host: ${process.env.DB_HOST}`);
    console.log(`   Port: ${process.env.DB_PORT}`);
    console.log(`   Database: ${process.env.DB_NAME}`);
    console.log(`   User: ${process.env.DB_USER}`);

  } catch (error) {
    console.error('❌ MySQL setup failed:', error.message);
    console.log('\n💡 Make sure MySQL is running and the credentials in config.env are correct.');
  } finally {
    if (connection) {
      await connection.end();
    }
    process.exit(0);
  }
};

// Run setup if this file is executed directly
if (require.main === module) {
  setupDatabase();
}

module.exports = setupDatabase;








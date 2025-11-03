const { sequelize, testConnection } = require('./config/database');

const testDatabase = async () => {
  try {
    console.log('🔍 Testing database connection...');
    console.log('🗄️ Using MySQL database');
    
    await testConnection();
    
    // Test basic query
    const [results] = await sequelize.query('SELECT 1 as test');
    console.log('✅ Database query test successful:', results[0]);
    
    console.log('🎉 Database is ready for login and signup!');
    console.log('📝 Next steps:');
    console.log('   1. Run: node seeder.js');
    console.log('   2. Run: npm run dev');
    console.log('   3. Test login/signup in frontend');

  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    console.log('\n💡 Troubleshooting tips:');
    console.log('1. Make sure sqlite3 is installed: npm install sqlite3');
    console.log('2. Check file permissions in backend directory');
  } finally {
    await sequelize.close();
    process.exit(0);
  }
};

testDatabase();

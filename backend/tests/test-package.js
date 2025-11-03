const { sequelize } = require('./config/database-sqlite');
const Package = require('./models/Package');

const testPackage = async () => {
  try {
    console.log('Testing Package model...');
    
    // Test if Package model is loaded
    console.log('Package model:', Package);
    console.log('Package.find method:', typeof Package.find);
    
    // Test database connection
    await sequelize.authenticate();
    console.log('✅ Database connected');
    
    // Test Package.findAll
    const packages = await Package.findAll();
    console.log('✅ Found packages:', packages.length);
    console.log('Packages:', packages.map(p => ({ id: p.id, name: p.name, price: p.price })));
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Full error:', error);
  } finally {
    await sequelize.close();
    process.exit(0);
  }
};

testPackage();







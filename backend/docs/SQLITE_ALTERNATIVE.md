# SQLite Alternative (No Server Required)

If you don't want to install MySQL, you can use SQLite which is file-based and requires no server setup.

## Quick SQLite Setup

### 1. Install SQLite Dependencies
```bash
npm install sqlite3 sequelize
```

### 2. Update Database Config
Replace the content of `config/database.js` with:

```javascript
const { Sequelize } = require('sequelize');
require('dotenv').config({ path: './config.env' });

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  define: {
    timestamps: true,
    underscored: true,
    freezeTableName: true
  }
});

const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connected to SQLite database');
  } catch (error) {
    console.error('SQLite connection error:', error);
  }
};

module.exports = { sequelize, testConnection };
```

### 3. Update Environment
Update `config.env`:
```env
# SQLite Configuration (no server needed)
DB_TYPE=sqlite
DB_STORAGE=./database.sqlite

# JWT Configuration
JWT_SECRET=roamy_jwt_secret_key_2024

# PayU Configuration
PAYU_KEY=your_payu_key
PAYU_SALT=your_payu_salt
PAYU_BASE_URL=https://test.payu.in

# Server Configuration
PORT=5000
NODE_ENV=development
```

### 4. Test and Run
```bash
# Test connection
node test-connection.js

# Setup database
node setup-mysql.js

# Seed data
node seeder.js

# Start server
npm run dev
```

## Benefits of SQLite
- ✅ No server installation required
- ✅ Single file database
- ✅ Perfect for development
- ✅ Easy to backup (just copy the .sqlite file)
- ✅ Works offline

## When to Use MySQL vs SQLite
- **SQLite**: Development, testing, small projects
- **MySQL**: Production, multiple users, complex queries








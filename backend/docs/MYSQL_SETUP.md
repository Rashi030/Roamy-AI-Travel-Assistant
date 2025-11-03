# MySQL Setup Guide for Roamy Backend

## Prerequisites

1. **MySQL Server**: Make sure MySQL is installed and running on your system
2. **Node.js**: Version 14 or higher
3. **npm**: Package manager

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Database
Update `config.env` with your MySQL credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=roamyApp
DB_PORT=3306
```

### 3. Setup Database
```bash
# Create database and tables
node setup-mysql.js

# Seed database with sample data
node seeder.js
```

### 4. Start the Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## Database Schema

### Users Table
- `id` (Primary Key, Auto Increment)
- `name` (VARCHAR 50)
- `email` (VARCHAR, Unique)
- `password` (VARCHAR 255, Hashed)
- `role` (ENUM: 'user', 'admin')
- `avatar_public_id` (VARCHAR)
- `avatar_url` (VARCHAR)
- `phone` (VARCHAR 20)
- `address_street` (VARCHAR)
- `address_city` (VARCHAR)
- `address_state` (VARCHAR)
- `address_zipCode` (VARCHAR)
- `address_country` (VARCHAR)
- `isVerified` (BOOLEAN)
- `resetPasswordToken` (VARCHAR)
- `resetPasswordExpire` (DATETIME)
- `createdAt` (DATETIME)
- `updatedAt` (DATETIME)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile

## Sample Data

After running the seeder, you'll have:

### Admin User
- Email: `admin@roamy.com`
- Password: `admin123`
- Role: `admin`

### Regular User
- Email: `john@example.com`
- Password: `password123`
- Role: `user`

## Troubleshooting

### Common Issues

1. **Connection Refused**
   - Make sure MySQL server is running
   - Check if the port (3306) is correct
   - Verify credentials in `config.env`

2. **Database Not Found**
   - Run `node setup-mysql.js` to create the database
   - Check if the database name is correct

3. **Permission Denied**
   - Make sure the MySQL user has proper permissions
   - Check if the user can create databases

### Testing the Setup

1. Start the server: `npm run dev`
2. Test registration: `POST http://localhost:5000/api/auth/register`
3. Test login: `POST http://localhost:5000/api/auth/login`

## Development Notes

- The application uses Sequelize ORM for database operations
- Passwords are automatically hashed using bcryptjs
- JWT tokens are used for authentication
- Database tables are automatically created on first run








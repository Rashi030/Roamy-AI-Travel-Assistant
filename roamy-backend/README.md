# 🌍 Roamy Backend API

A complete Node.js backend API for the Roamy travel and e-commerce platform, built with Express.js and MongoDB.

## ✨ Features

- **RESTful API**: Well-structured REST API endpoints
- **JWT Authentication**: Secure token-based authentication
- **Role-based Access**: Admin and user role management
- **MongoDB Integration**: Mongoose ODM with optimized schemas
- **Input Validation**: Comprehensive request validation
- **Security**: Helmet.js, CORS, and security headers
- **Error Handling**: Centralized error handling middleware
- **PayU Integration**: Complete payment processing
- **File Upload**: Image upload for packages and photos
- **Activity Logging**: User activity tracking
- **Games & Rewards**: Travel games and crypto rewards system

## 🚀 Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **PayU Gateway** - Payment processing
- **Web3** - Crypto integration

## 📁 Project Structure

```
roamy-backend/
├── config/                 # Database Configuration
├── middleware/             # Express Middleware
├── models/                 # MongoDB Schemas
├── routes/                 # API Route Handlers
├── services/               # Business Logic Services
├── utils/                  # Utility Functions
├── uploads/                # File Uploads
├── scripts/                # Setup & Utility Scripts
├── tests/                  # Test Files
├── docs/                   # Backend Documentation
├── server.js               # Main Server File
├── seeder.js               # Database Seeder
└── config.env              # Environment Variables
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud)
- npm or yarn

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration
Create a `config.env` file in the root directory:

```env
MONGO_URI=mongodb://localhost:27017/roamyApp
JWT_SECRET=your_jwt_secret_key
PAYU_KEY=your_payu_merchant_key
PAYU_SALT=your_payu_salt_key
PAYU_BASE_URL=https://test.payu.in
PORT=5000
NODE_ENV=development
```

### 3. Start MongoDB
Ensure MongoDB is running locally or update the URI

### 4. Seed Sample Data (Optional)
```bash
npm run seed
```

### 5. Start the Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The API will be available at `http://localhost:5000`

## 🔐 Default Accounts

After running the seeder:
- **Admin**: admin@roamy.com / admin123
- **User**: john@example.com / user123

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get user profile
- `PUT /api/auth/profile` - Update profile

### Packages
- `GET /api/packages` - Get all packages with filtering
- `GET /api/packages/:id` - Get single package
- `POST /api/packages` - Create package (Admin)
- `PUT /api/packages/:id` - Update package (Admin)
- `DELETE /api/packages/:id` - Delete package (Admin)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `PUT /api/orders/:id/status` - Update order status (Admin)

### Payments
- `POST /api/payment/payu/initiate` - Initialize PayU payment
- `POST /api/payment/payu/callback` - PayU callback
- `GET /api/payment/:id/status` - Get payment status

### Games & Rewards
- `GET /api/games/points` - Get user points
- `POST /api/games/quiz` - Submit quiz answers
- `POST /api/games/puzzle` - Submit puzzle score

## 🚀 Deployment

### Environment Variables for Production
```env
NODE_ENV=production
MONGO_URI=your_production_mongodb_uri
JWT_SECRET=your_secure_jwt_secret
PAYU_KEY=your_production_payu_key
PAYU_SALT=your_production_payu_salt
PAYU_BASE_URL=https://secure.payu.in
PORT=5000
```

### Deploy to Petrodcytl Panel
1. Upload the project files to your server
2. Install dependencies: `npm install --production`
3. Set environment variables
4. Start the application: `npm start`
5. Configure reverse proxy if needed

## 🔧 Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests
- `npm run seed` - Seed database with sample data
- `npm run setup` - Complete setup for new developers
- `npm run check-db` - Check database connection
- `npm run clear-wishlist` - Clear all wishlist items

## 📝 API Documentation

For detailed API documentation, check the `/docs` directory or visit the API endpoints directly.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
1. Check the documentation
2. Review the code examples
3. Check existing issues
4. Create a new issue with details

---

**Built with ❤️ for travelers around the world**
# Roamy Backend API

A comprehensive Node.js/Express.js backend for the Roamy Travel & E-commerce website with PayU payment integration.

## Features

- **Authentication & Authorization**: JWT-based user authentication with role-based access control
- **User Management**: User registration, login, profile management, and wishlist functionality
- **Package Management**: Travel packages with categories, filtering, search, and reviews
- **Order Management**: Complete order lifecycle with status tracking
- **Payment Integration**: PayU Payment Gateway integration with sandbox support
- **Security**: Input validation, password hashing, CORS, and security headers
- **Database**: MongoDB with Mongoose ODM

## Tech Stack

- **Runtime**: Node.js (LTS)
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **Authentication**: JWT + bcryptjs
- **Validation**: express-validator
- **Security**: Helmet.js, CORS
- **Payment**: PayU Gateway

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud)
- PayU Merchant Account (for production)

## Installation

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   - Copy `config.env.example` to `config.env`
   - Update the following variables:
     ```env
     MONGO_URI=mongodb://localhost:27017/roamyApp
     JWT_SECRET=your_jwt_secret_key
     PAYU_KEY=your_payu_merchant_key
     PAYU_SALT=your_payu_salt_key
     PAYU_BASE_URL=https://test.payu.in
     PORT=5000
     NODE_ENV=development
     ```

4. **Database Setup**
   - Ensure MongoDB is running
   - The application will automatically create the database

5. **Seed Sample Data (Optional)**
   ```bash
   npm run seed
   ```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile

### Packages
- `GET /api/packages` - Get all packages with filtering
- `GET /api/packages/:id` - Get single package
- `POST /api/packages` - Create package (Admin)
- `PUT /api/packages/:id` - Update package (Admin)
- `DELETE /api/packages/:id` - Delete package (Admin)
- `POST /api/packages/:id/reviews` - Add review to package
- `GET /api/packages/featured/featured` - Get featured packages

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/status` - Update order status (Admin)
- `PUT /api/orders/:id/cancel` - Cancel order
- `GET /api/orders/admin/all` - Get all orders (Admin)

### Payments
- `POST /api/payment/payu/initiate` - Initialize PayU payment
- `POST /api/payment/payu/callback` - PayU payment callback
- `GET /api/payment/:paymentId/status` - Get payment status
- `GET /api/payment/user` - Get user payments
- `POST /api/payment/:paymentId/refund` - Process refund (Admin)

### User Management
- `GET /api/user/stats` - Get user statistics
- `PUT /api/user/wishlist` - Add/remove from wishlist
- `GET /api/user/wishlist` - Get user wishlist
- `GET /api/user/all` - Get all users (Admin)
- `PUT /api/user/:userId/role` - Update user role (Admin)
- `DELETE /api/user/:userId` - Delete user (Admin)

## Database Models

### User
- Basic info (name, email, password)
- Role-based access (user/admin)
- Address and contact details
- Wishlist functionality

### Package
- Travel package details
- Location and pricing
- Images and descriptions
- Reviews and ratings
- Itinerary and highlights

### Order
- Order items and pricing
- Shipping and travel information
- Payment status tracking
- Order lifecycle management

### Payment
- Payment transaction details
- Gateway response tracking
- Refund management
- Payment method support

## PayU Integration

The backend includes complete PayU Payment Gateway integration:

1. **Payment Initiation**: Creates payment request with hash verification
2. **Callback Processing**: Handles PayU response and updates order status
3. **Transaction Tracking**: Maintains complete payment history
4. **Sandbox Support**: Ready for testing with PayU test environment

### PayU Configuration
- Update `PAYU_KEY` and `PAYU_SALT` in environment variables
- Use `https://test.payu.in` for sandbox testing
- Configure success/failure URLs in PayU merchant panel

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs for password security
- **Input Validation**: express-validator for request validation
- **CORS Protection**: Configured for frontend origin
- **Security Headers**: Helmet.js for security headers
- **Role-based Access**: Admin and user role management

## Error Handling

- Comprehensive error handling middleware
- Validation error responses
- Database error handling
- Payment gateway error management

## Development

### Project Structure
```
backend/
├── models/          # Database models
├── routes/          # API route handlers
├── middleware/      # Custom middleware
├── utils/           # Utility functions
├── config.env       # Environment configuration
├── server.js        # Main server file
├── seeder.js        # Database seeder
└── package.json     # Dependencies
```

### Adding New Features
1. Create model in `models/` directory
2. Add routes in `routes/` directory
3. Update server.js with new routes
4. Add validation and error handling

### Testing
- Use Postman or similar tool for API testing
- Test with sample data from seeder
- Verify PayU integration in sandbox mode

## Deployment

### Environment Variables
- Set `NODE_ENV=production`
- Use production MongoDB URI
- Configure production PayU credentials
- Set secure JWT secret

### Production Considerations
- Use PM2 or similar process manager
- Enable HTTPS
- Set up monitoring and logging
- Configure backup strategies

## Support

For issues and questions:
1. Check the API documentation
2. Verify environment configuration
3. Check MongoDB connection
4. Review server logs

## License

MIT License - see LICENSE file for details.















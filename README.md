# 🌍 Roamy - Travel & E-commerce Website

A complete full-stack travel and e-commerce website built with modern technologies, featuring beautiful animations, secure authentication, and PayU payment integration.

## ✨ Features

### Frontend (React + Tailwind CSS)
- **Modern UI/UX**: Beautiful, responsive design with Tailwind CSS
- **Smooth Animations**: Framer Motion powered animations and transitions
- **Dark/Light Mode**: Theme toggle with system preference detection
- **Mobile First**: Fully responsive design for all devices
- **Search & Filtering**: Advanced search with multiple filter options
- **Shopping Cart**: Full cart functionality with local storage
- **Wishlist**: User wishlist management
- **User Authentication**: Complete login/register system

### Backend (Node.js + Express + MongoDB)
- **RESTful API**: Well-structured REST API endpoints
- **JWT Authentication**: Secure token-based authentication
- **Role-based Access**: Admin and user role management
- **MongoDB Integration**: Mongoose ODM with optimized schemas
- **Input Validation**: Comprehensive request validation
- **Security**: Helmet.js, CORS, and security headers
- **Error Handling**: Centralized error handling middleware

### Payment Integration
- **PayU Gateway**: Complete PayU payment integration
- **Sandbox Support**: Ready for testing and development
- **Transaction Tracking**: Complete payment history and status
- **Hash Verification**: Secure payment verification

## 🚀 Tech Stack

### Frontend
- **React 19** - Latest React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Icons** - Icon library

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

### Payment
- **PayU Gateway** - Payment processing
- **Crypto** - Hash generation and verification

## 📁 Project Structure

```
roamy/
├── 📁 backend/                 # Node.js Backend Server
│   ├── 📁 config/             # Database Configuration
│   ├── 📁 middleware/         # Express Middleware
│   ├── 📁 models/             # MongoDB Schemas
│   ├── 📁 routes/             # API Route Handlers
│   ├── 📁 services/           # Business Logic Services
│   ├── 📁 utils/              # Utility Functions
│   ├── 📁 uploads/            # File Uploads
│   ├── 📁 scripts/            # Setup & Utility Scripts
│   ├── 📁 tests/              # Test Files
│   ├── 📁 docs/               # Backend Documentation
│   ├── 📄 server.js           # Main Server File
│   ├── 📄 seeder.js           # Database Seeder
│   └── 📄 config.env          # Environment Variables
├── 📁 frontend/               # React Frontend Application
│   ├── 📁 src/
│   │   ├── 📁 components/     # Reusable Components
│   │   ├── 📁 contexts/       # React Contexts
│   │   ├── 📁 pages/          # Page Components
│   │   ├── 📁 services/       # API Services
│   │   ├── 📁 data/           # Static Data
│   │   ├── 📄 App.jsx         # Main App Component
│   │   └── 📄 index.js        # Entry Point
│   ├── 📁 public/             # Static Assets
│   ├── 📁 docs/               # Frontend Documentation
│   ├── 📁 scripts/            # Frontend Scripts
│   └── 📄 tailwind.config.js  # Tailwind Configuration
├── 📁 docs/                   # Project Documentation
├── 📄 start.js               # Project Launcher Script
└── 📄 README.md              # Main Project Documentation
```

> 📖 **Detailed Structure**: See [PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md) for complete directory breakdown

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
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

4. **Start MongoDB**
   - Ensure MongoDB is running locally or update the URI

5. **Seed Sample Data (Optional)**
   ```bash
   npm run seed
   ```

6. **Start the server**
   ```bash
   npm run dev
   ```

The backend will start on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

The frontend will open at `http://localhost:3000`

## 🔐 Default Users

After running the seeder, you'll have these default accounts:

### Admin User
- **Email**: admin@roamy.com
- **Password**: admin123
- **Role**: Admin

### Regular User
- **Email**: john@example.com
- **Password**: user123
- **Role**: User

## 📱 Key Features

### User Experience
- **Hero Section**: Animated hero with call-to-action
- **Featured Packages**: Grid display of travel packages
- **Search & Filter**: Advanced search with multiple filters
- **Responsive Design**: Mobile-first responsive layout
- **Dark Mode**: Complete theme switching

### Authentication & Security
- **JWT Tokens**: Secure authentication
- **Password Hashing**: bcryptjs encryption
- **Role-based Access**: Admin and user permissions
- **Input Validation**: Comprehensive form validation
- **CORS Protection**: Secure cross-origin requests

### Travel Features
- **Package Management**: Complete CRUD operations
- **Categories**: Adventure, beach, mountain, cultural, etc.
- **Reviews & Ratings**: User review system
- **Wishlist**: Save favorite packages
- **Booking System**: Complete order management

### Payment System
- **PayU Integration**: Ready for production
- **Transaction Tracking**: Complete payment history
- **Status Updates**: Real-time payment status
- **Refund Support**: Admin refund management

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

## 🔧 Development

### Adding New Features
1. Create models in `backend/models/`
2. Add routes in `backend/routes/`
3. Update `server.js` with new routes
4. Create React components in `frontend/src/components/`
5. Add pages in `frontend/src/pages/`

### Code Style
- Use meaningful variable and function names
- Follow existing code patterns
- Add proper error handling
- Include input validation
- Write clear documentation

## 🚀 Deployment

### Backend Deployment
1. Set `NODE_ENV=production`
2. Use production MongoDB URI
3. Configure production PayU credentials
4. Set secure JWT secret
5. Use PM2 or similar process manager

### Frontend Deployment
1. Run `npm run build`
2. Deploy `build/` folder to hosting service
3. Configure environment variables
4. Update API endpoints for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
1. Check the documentation
2. Review the code examples
3. Check existing issues
4. Create a new issue with details

## 🙏 Acknowledgments

- **Unsplash** - Beautiful travel images
- **Heroicons** - Icon library
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library

---

**Built with ❤️ for travelers around the world**















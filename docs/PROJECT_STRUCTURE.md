# 📁 Roamy Project Structure

This document outlines the complete project structure and organization of the Roamy travel and e-commerce website.

## 🏗️ Root Directory Structure

```
roamy/
├── 📁 backend/                 # Node.js Backend Server
├── 📁 frontend/               # React Frontend Application
├── 📁 docs/                   # Project Documentation
├── 📄 start.js               # Project Launcher Script
├── 📄 package.json           # Root Dependencies
└── 📄 README.md              # Main Project Documentation
```

## 🔧 Backend Structure (`/backend`)

```
backend/
├── 📁 config/                 # Database Configuration
│   ├── database.js           # Main database config
│   └── database-sqlite.js    # SQLite alternative
├── 📁 middleware/             # Express Middleware
│   ├── auth.js              # Authentication middleware
│   └── upload.js            # File upload middleware
├── 📁 models/                 # Database Models (Mongoose)
│   ├── ActivityLog.js       # User activity logging
│   ├── Expense.js           # Travel expenses
│   ├── Game.js              # Games and quizzes
│   ├── GameScore.js         # Game scores
│   ├── Order.js             # Order management
│   ├── Package.js           # Travel packages
│   ├── Payment.js           # Payment records
│   ├── Photo.js             # Photo gallery
│   ├── Reward.js            # Rewards system
│   ├── TravelPlan.js        # Travel planning
│   ├── User.js              # User management
│   └── Wishlist.js          # User wishlist
├── 📁 routes/                 # API Routes
│   ├── activityLogs.js      # Activity logging endpoints
│   ├── admin.js             # Admin panel routes
│   ├── auth.js              # Authentication routes
│   ├── games.js             # Games and rewards
│   ├── orders.js            # Order management
│   ├── packages.js          # Package management
│   ├── payments.js          # Payment processing
│   ├── travelAssistant.js   # Travel assistant features
│   └── users.js             # User management
├── 📁 services/               # Business Logic Services
│   ├── activityLogger.js    # Activity logging service
│   ├── chatbotService.js    # AI chatbot service
│   └── cryptoRewardsService.js # Crypto rewards
├── 📁 utils/                  # Utility Functions
│   ├── generateToken.js     # JWT token generation
│   └── payuHelper.js        # PayU payment helpers
├── 📁 uploads/                # File Uploads
│   ├── packages/            # Package images
│   └── photos/              # User photos
├── 📁 scripts/                # Setup & Utility Scripts
│   ├── check-db.js          # Database connection check
│   ├── clear-wishlist.js    # Wishlist cleanup
│   ├── quick-setup.js       # Quick project setup
│   └── setup-mysql.js       # MySQL setup
├── 📁 tests/                  # Test Files
│   ├── test-*.js            # Various test files
│   └── ...                  # Additional test files
├── 📁 docs/                   # Backend Documentation
│   ├── MYSQL_INSTALLATION_GUIDE.md
│   ├── MYSQL_SETUP.md
│   └── SQLITE_ALTERNATIVE.md
├── 📄 server.js              # Main server file
├── 📄 seeder.js              # Database seeder
├── 📄 config.env             # Environment variables
├── 📄 package.json           # Backend dependencies
└── 📄 README.md              # Backend documentation
```

## 🎨 Frontend Structure (`/frontend`)

```
frontend/
├── 📁 public/                 # Static Assets
│   └── index.html            # Main HTML file
├── 📁 src/                    # Source Code
│   ├── 📁 components/         # React Components
│   │   ├── 📁 admin/         # Admin Components
│   │   │   ├── ActivityLogs.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── LogsManagement.jsx
│   │   │   ├── PackageDetailView.jsx
│   │   │   ├── PackageForm.jsx
│   │   │   ├── PackagesManagement.jsx
│   │   │   ├── PricingManagement.jsx
│   │   │   ├── TripPlanEditor.jsx
│   │   │   └── UsersManagement.jsx
│   │   ├── 📁 auth/          # Authentication Components
│   │   │   ├── AdminRoute.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── 📁 common/        # Common Components
│   │   │   ├── ChatWidget.jsx
│   │   │   └── RecentRewards.jsx
│   │   ├── 📁 expense/       # Expense Tracking
│   │   │   ├── ExpenseTracker.jsx
│   │   │   └── ExpenseTrackerInline.jsx
│   │   ├── 📁 games/         # Games & Quizzes
│   │   │   ├── DestinationQuiz.jsx
│   │   │   └── TravelPuzzleGame.jsx
│   │   ├── 📁 home/          # Home Page Components
│   │   │   ├── CallToAction.jsx
│   │   │   ├── FeaturedPackages.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── Stats.jsx
│   │   │   └── Testimonials.jsx
│   │   ├── 📁 layout/        # Layout Components
│   │   │   ├── Footer.jsx
│   │   │   ├── Layout.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── SidebarNavigation.jsx
│   │   ├── 📁 packages/      # Package Components
│   │   │   ├── EnhancedPackageCard.jsx
│   │   │   ├── EnhancedPackagesGrid.jsx
│   │   │   ├── MapModal.jsx
│   │   │   └── PackageDetailsModal.jsx
│   │   └── 📁 travel/        # Travel Features
│   │       ├── GamesSection.jsx
│   │       ├── PhotoGallery.jsx
│   │       ├── RewardsSection.jsx
│   │       ├── TravelAssistant.jsx
│   │       └── WeatherWidget.jsx
│   ├── 📁 contexts/           # React Contexts
│   │   ├── AuthContext.jsx   # Authentication context
│   │   ├── CartContext.jsx   # Shopping cart context
│   │   ├── PackageContext.jsx # Package management
│   │   ├── ThemeContext.jsx  # Theme management
│   │   └── WishlistContext.jsx # Wishlist management
│   ├── 📁 data/               # Static Data
│   │   └── packagesData.js   # Sample package data
│   ├── 📁 pages/              # Page Components
│   │   ├── About.jsx
│   │   ├── Admin.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── AdminLanding.jsx
│   │   ├── AdminLogin.jsx
│   │   ├── AdminPage.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Contact.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── NotFound.jsx
│   │   ├── OrderDetail.jsx
│   │   ├── Orders.jsx
│   │   ├── PackageDetail.jsx
│   │   ├── Packages.jsx
│   │   ├── PaymentPage.jsx
│   │   ├── Profile.jsx
│   │   ├── Register.jsx
│   │   ├── Services.jsx
│   │   ├── TravelAssistant.jsx
│   │   └── Wishlist.jsx
│   ├── 📁 services/           # API Services
│   │   └── api.js            # API client
│   ├── 📄 App.jsx            # Main App component
│   ├── 📄 index.js           # Entry point
│   └── 📄 index.css          # Global styles
├── 📁 docs/                   # Frontend Documentation
├── 📁 scripts/                # Frontend Scripts
├── 📄 package.json           # Frontend dependencies
├── 📄 tailwind.config.js     # Tailwind CSS config
├── 📄 postcss.config.js      # PostCSS config
└── 📄 README.md              # Frontend documentation
```

## 📚 Documentation Structure (`/docs`)

```
docs/
├── 📄 PROJECT_STRUCTURE.md   # This file
├── 📄 TRAVEL_ASSISTANT_FEATURES.md # Travel assistant features
└── 📄 ...                    # Additional documentation
```

## 🚀 Key Features by Directory

### Backend Features
- **Authentication**: JWT-based auth with role management
- **Database**: MongoDB with Mongoose ODM
- **API**: RESTful API with comprehensive endpoints
- **Payment**: PayU integration for payments
- **File Upload**: Image upload for packages and photos
- **Logging**: Activity logging and monitoring
- **Games**: Travel games and rewards system

### Frontend Features
- **UI/UX**: Modern React with Tailwind CSS
- **Animations**: Framer Motion for smooth transitions
- **State Management**: React Context for global state
- **Routing**: React Router for navigation
- **Responsive**: Mobile-first responsive design
- **Theme**: Dark/light mode support
- **Components**: Reusable component library

## 🔧 Development Workflow

1. **Backend Development**: Work in `/backend` directory
2. **Frontend Development**: Work in `/frontend` directory
3. **Documentation**: Add docs to `/docs` directory
4. **Testing**: Backend tests in `/backend/tests`
5. **Scripts**: Utility scripts in respective `/scripts` directories

## 📝 File Naming Conventions

- **Components**: PascalCase (e.g., `UserProfile.jsx`)
- **Pages**: PascalCase (e.g., `HomePage.jsx`)
- **Utilities**: camelCase (e.g., `generateToken.js`)
- **Configs**: kebab-case (e.g., `tailwind.config.js`)
- **Tests**: `test-` prefix (e.g., `test-auth.js`)

## 🎯 Best Practices

1. **Separation of Concerns**: Clear separation between frontend and backend
2. **Modular Structure**: Components organized by feature/functionality
3. **Documentation**: Comprehensive documentation for all major features
4. **Testing**: Proper test organization and coverage
5. **Configuration**: Environment-specific configurations
6. **Security**: Proper authentication and authorization
7. **Performance**: Optimized for production deployment

---

This structure ensures maintainability, scalability, and ease of development for the Roamy travel and e-commerce platform.

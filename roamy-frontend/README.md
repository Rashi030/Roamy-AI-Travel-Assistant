# 🌍 Roamy Frontend

A modern React frontend application for the Roamy travel and e-commerce platform, built with React 18, Tailwind CSS, and Framer Motion.

## ✨ Features

- **Modern UI/UX**: Beautiful, responsive design with Tailwind CSS
- **Smooth Animations**: Framer Motion powered animations and transitions
- **Dark/Light Mode**: Theme toggle with system preference detection
- **Mobile First**: Fully responsive design for all devices
- **Search & Filtering**: Advanced search with multiple filter options
- **Shopping Cart**: Full cart functionality with local storage
- **Wishlist**: User wishlist management
- **User Authentication**: Complete login/register system
- **Admin Panel**: Full admin dashboard for content management
- **Travel Assistant**: Games, expense tracking, and photo gallery
- **Payment Integration**: Secure payment processing

## 🚀 Tech Stack

- **React 18** - Latest React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Icons** - Icon library
- **React Hot Toast** - Notifications
- **React Helmet Async** - SEO management

## 📁 Project Structure

```
roamy-frontend/
├── public/                 # Static Assets
├── src/                    # Source Code
│   ├── components/         # React Components
│   │   ├── admin/         # Admin Components
│   │   ├── auth/          # Authentication Components
│   │   ├── common/        # Common Components
│   │   ├── expense/       # Expense Tracking
│   │   ├── games/         # Games & Quizzes
│   │   ├── home/          # Home Page Components
│   │   ├── layout/        # Layout Components
│   │   ├── packages/      # Package Components
│   │   └── travel/        # Travel Features
│   ├── contexts/           # React Contexts
│   ├── pages/              # Page Components
│   ├── services/           # API Services
│   ├── data/               # Static Data
│   ├── App.jsx            # Main App Component
│   └── index.js           # Entry Point
├── docs/                   # Frontend Documentation
└── scripts/                # Frontend Scripts
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration
Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_PAYU_KEY=your_payu_key
REACT_APP_PAYU_SALT=your_payu_salt
REACT_APP_PAYU_BASE_URL=https://test.payu.in
```

### 3. Start Development Server
```bash
npm start
```

The application will open at `http://localhost:3000`

## 🎯 Key Features

### User Experience
- **Hero Section**: Animated hero with call-to-action
- **Featured Packages**: Grid display of travel packages
- **Search & Filter**: Advanced search with multiple filters
- **Responsive Design**: Mobile-first responsive layout
- **Dark Mode**: Complete theme switching

### Authentication & Security
- **JWT Tokens**: Secure authentication
- **Protected Routes**: Route protection based on authentication
- **Role-based Access**: Admin and user permissions
- **Input Validation**: Comprehensive form validation

### Travel Features
- **Package Management**: Complete CRUD operations
- **Categories**: Adventure, beach, mountain, cultural, etc.
- **Reviews & Ratings**: User review system
- **Wishlist**: Save favorite packages
- **Booking System**: Complete order management

### Admin Panel
- **Dashboard**: Complete admin dashboard
- **Package Management**: Add, edit, delete packages
- **User Management**: Manage users and roles
- **Order Management**: Track and manage orders
- **Analytics**: Activity logs and statistics

### Travel Assistant
- **Expense Tracker**: Track travel expenses
- **Photo Gallery**: Upload and manage travel photos
- **Games**: Travel quizzes and puzzle games
- **Rewards**: Earn points and crypto rewards

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

This creates a `build` folder with optimized production files.

### Deploy to Petrodcytl Panel
1. Build the project: `npm run build`
2. Upload the `build` folder contents to your web server
3. Configure your web server to serve the React app
4. Set up environment variables for production
5. Configure API endpoints for production backend

### Environment Variables for Production
```env
REACT_APP_API_URL=https://your-api-domain.com
REACT_APP_PAYU_KEY=your_production_payu_key
REACT_APP_PAYU_SALT=your_production_payu_salt
REACT_APP_PAYU_BASE_URL=https://secure.payu.in
```

## 🔧 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues

## 🎨 Styling

This project uses Tailwind CSS for styling. Key features:
- **Utility-first**: Rapid UI development
- **Responsive**: Mobile-first design
- **Customizable**: Easy theme customization
- **Dark Mode**: Built-in dark mode support

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Mobile**: 320px and up
- **Tablet**: 768px and up
- **Desktop**: 1024px and up
- **Large Desktop**: 1280px and up

## 🔐 Authentication Flow

1. **Registration**: Users can register with email and password
2. **Login**: Secure JWT-based authentication
3. **Protected Routes**: Automatic redirection for unauthorized users
4. **Role-based Access**: Different access levels for users and admins
5. **Token Management**: Automatic token refresh and logout

## 🎮 Games & Features

- **Destination Quiz**: Test knowledge about travel destinations
- **Travel Puzzle**: Interactive puzzle games
- **Expense Tracker**: Track and categorize travel expenses
- **Photo Gallery**: Upload and organize travel photos
- **Rewards System**: Earn points and crypto rewards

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
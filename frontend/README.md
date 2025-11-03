# Roamy Frontend

A modern, responsive React frontend for the Roamy Travel & E-commerce website with beautiful animations and user experience.

## Features

- **Modern React 19**: Built with the latest React features and hooks
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Beautiful Animations**: Smooth animations using Framer Motion
- **Dark/Light Mode**: Theme toggle with system preference detection
- **Authentication**: Complete user registration, login, and profile management
- **Shopping Cart**: Full cart functionality with local storage
- **Wishlist**: User wishlist management
- **Search & Filtering**: Advanced search and filtering for travel packages
- **Payment Integration**: Ready for PayU payment gateway integration

## Tech Stack

- **Frontend Framework**: React 19 with JSX
- **Styling**: Tailwind CSS with custom components
- **Animations**: Framer Motion
- **State Management**: React Context API
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios
- **Icons**: React Icons (Heroicons)
- **Forms**: Custom form handling with validation
- **Notifications**: React Hot Toast

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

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

The application will open at `http://localhost:3000`

## Project Structure

```
frontend/
├── public/                 # Static files
├── src/
│   ├── components/         # Reusable components
│   │   ├── auth/          # Authentication components
│   │   ├── home/          # Home page components
│   │   ├── layout/        # Layout components
│   │   └── ui/            # UI components
│   ├── contexts/          # React contexts
│   ├── pages/             # Page components
│   ├── utils/             # Utility functions
│   ├── App.jsx            # Main app component
│   └── index.js           # Entry point
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
└── package.json           # Dependencies
```

## Key Components

### Layout Components
- **Navbar**: Responsive navigation with search, cart, and user menu
- **Footer**: Comprehensive footer with links and newsletter signup
- **Layout**: Main layout wrapper with authentication loading

### Home Components
- **Hero**: Animated hero section with call-to-action
- **FeaturedPackages**: Grid of featured travel packages
- **Services**: Service highlights with icons and descriptions
- **Testimonials**: Customer reviews and ratings
- **Stats**: Key statistics and achievements
- **CallToAction**: Bottom CTA section

### Authentication Components
- **ProtectedRoute**: Route protection for authenticated users
- **AdminRoute**: Route protection for admin users only

## Context Providers

### AuthContext
- User authentication state
- Login/logout functionality
- User profile management
- JWT token handling

### ThemeContext
- Dark/light mode toggle
- System preference detection
- Theme persistence

### CartContext
- Shopping cart state
- Add/remove items
- Quantity management
- Local storage persistence

### WishlistContext
- User wishlist management
- API integration
- Wishlist persistence

## Styling

The project uses Tailwind CSS with custom component classes:

- **Custom Components**: `.btn-primary`, `.card`, `.input-field`
- **Animations**: Custom keyframes and animation utilities
- **Responsive Design**: Mobile-first responsive utilities
- **Dark Mode**: Complete dark mode support

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## Environment Variables

The frontend is configured to proxy API requests to the backend at `http://localhost:5000`. Make sure the backend is running for full functionality.

## Features in Development

- Advanced search and filtering
- Payment gateway integration
- Admin dashboard
- User profile management
- Order tracking
- Review system

## Contributing

1. Follow the existing code style
2. Use meaningful component and variable names
3. Add proper error handling
4. Ensure responsive design
5. Test on multiple devices

## License

MIT License - see LICENSE file for details.















import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useWishlist } from '../../contexts/WishlistContext';
import { 
  HiMenu, 
  HiX, 
  HiHome,
  HiCube,
  HiCog,
  HiSparkles,
  HiInformationCircle,
  HiMail,
  HiUser,
  HiSearch,
  HiHeart
} from 'react-icons/hi';

const SidebarNavigation = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const { getWishlistCount } = useWishlist();

  const navItems = [
    { name: 'Home', path: '/', icon: HiHome },
    { name: 'Packages', path: '/packages', icon: HiCube },
    { name: 'Wishlist', path: '/wishlist', icon: HiHeart },
    { name: 'Services', path: '/services', icon: HiCog },
    { name: 'Games & More', path: '/travel-assistant', icon: HiSparkles },
    { name: 'About', path: '/about', icon: HiInformationCircle },
    { name: 'Contact', path: '/contact', icon: HiMail }
  ];

  const handleLogout = () => {
    // Add logout logic here
    console.log('Logout clicked');
    setIsProfileOpen(false);
  };

  return (
    <div className="flex h-screen bg-gray-900 overflow-hidden">
      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={{ width: isCollapsed ? '4rem' : '16rem' }}
        className="bg-blue-900 text-white transition-all duration-300 ease-in-out flex-shrink-0 z-10"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-blue-800">
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xl font-bold text-yellow-400"
              >
                Roamy
              </motion.div>
            )}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-2 rounded-lg hover:bg-blue-800 transition-colors duration-200"
            >
              {isCollapsed ? <HiMenu className="h-5 w-5" /> : <HiX className="h-5 w-5" />}
            </button>
          </div>

          {/* Search Bar */}
          <div className="p-4 border-b border-blue-800">
            <div className="relative">
              <HiSearch className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder={isCollapsed ? "" : "Search packages..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-10 pr-4 py-2 text-sm bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400 ${
                  isCollapsed ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              />
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 p-4 overflow-y-auto">
            <ul className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors duration-200 ${
                        isActive
                          ? 'bg-blue-800 text-white'
                          : 'text-gray-300 hover:bg-blue-800 hover:text-white'
                      }`}
                    >
                      <Icon className="h-5 w-5 flex-shrink-0" />
                      <AnimatePresence>
                        {!isCollapsed && (
                          <motion.span
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: 'auto' }}
                            exit={{ opacity: 0, width: 0 }}
                            className="font-medium whitespace-nowrap overflow-hidden flex items-center"
                          >
                            {item.name}
                            {item.name === 'Wishlist' && getWishlistCount() > 0 && (
                              <span className="ml-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                {getWishlistCount()}
                              </span>
                            )}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Profile Section */}
          <div className="p-4 border-t border-blue-800">
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center space-x-3 w-full px-3 py-2 rounded-lg hover:bg-blue-800 transition-colors duration-200"
              >
                <HiUser className="h-5 w-5 flex-shrink-0" />
                <AnimatePresence>
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className="font-medium whitespace-nowrap overflow-hidden"
                    >
                      Profile
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              {/* Profile Dropdown */}
              <AnimatePresence>
                {isProfileOpen && !isCollapsed && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute bottom-full left-0 right-0 mb-2 bg-gray-800 rounded-lg shadow-lg border border-gray-700 py-2 z-50"
                  >
                    <button
                      onClick={() => setIsProfileOpen(false)}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700"
                    >
                      Profile
                    </button>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-gray-700"
                    >
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col bg-gray-800 overflow-hidden">
        {/* Top Navigation Bar */}
        <div className="bg-blue-600 text-white px-6 py-4 flex items-center justify-between z-20 relative">
          <div className="text-xl font-bold text-yellow-400">
            Roamy
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                <HiUser className="h-5 w-5" />
                <span>Profile</span>
              </button>
              
              {/* Profile Dropdown */}
              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 top-full mt-2 w-48 bg-gray-800 rounded-lg shadow-lg border border-gray-700 py-2 z-50"
                  >
                    <button
                      onClick={() => setIsProfileOpen(false)}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700"
                    >
                      Profile
                    </button>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-gray-700"
                    >
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-gray-700 px-6 py-4 border-b border-gray-600">
          <div className="relative">
            <HiSearch className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search packages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Hero Section */}
          <div className="bg-blue-600 text-white px-6 py-8">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-3xl font-bold mb-4">Get in touch with our travel experts for personalized assistance</h1>
              <p className="text-lg opacity-90">We're here to help you plan your perfect trip</p>
            </div>
          </div>

          {/* Content Section */}
          <div className="px-6 py-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-white mb-6">Get in Touch</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-700 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-white mb-4">Contact Information</h3>
                  <div className="space-y-3 text-gray-300">
                    <p>📧 Email: support@roamy.com</p>
                    <p>📞 Phone: +1 (555) 123-4567</p>
                    <p>📍 Address: 123 Travel Street, Adventure City</p>
                  </div>
                </div>
                <div className="bg-gray-700 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-white mb-4">Games & More</h3>
                  <p className="text-gray-300 mb-4">Get personalized travel recommendations and assistance from our AI-powered travel assistant.</p>
                  <Link
                    to="/travel-assistant"
                    className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
                  >
                    Try Games & More
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Section */}
          <div className="bg-gray-900 px-6 py-8 border-t border-gray-700">
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-gray-400">© 2024 Roamy. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SidebarNavigation;

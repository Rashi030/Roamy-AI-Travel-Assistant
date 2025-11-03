import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiShieldCheck, HiCog, HiUsers, HiCube, HiChartBar, HiLockClosed } from 'react-icons/hi';

const AdminLanding = () => {
  const features = [
    {
      icon: HiCube,
      title: 'Package Management',
      description: 'Create, edit, and manage travel packages with detailed itineraries'
    },
    {
      icon: HiUsers,
      title: 'User Management',
      description: 'Manage user accounts, roles, and permissions'
    },
    {
      icon: HiChartBar,
      title: 'Analytics Dashboard',
      description: 'View comprehensive statistics and reports'
    },
    {
      icon: HiCog,
      title: 'System Settings',
      description: 'Configure system settings and preferences'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <HiShieldCheck className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Admin Portal</h1>
                <p className="text-gray-600">Roamy Travel Management System</p>
              </div>
            </div>
            <Link
              to="/"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Welcome to Admin Dashboard
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Manage your travel platform with powerful tools for package creation, 
              user management, and comprehensive analytics.
            </p>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-center h-12 w-12 bg-blue-100 rounded-lg mb-4">
                <feature.icon className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Login Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto"
        >
          <div className="text-center mb-6">
            <div className="mx-auto h-16 w-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
              <HiLockClosed className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Admin Access Required
            </h3>
            <p className="text-gray-600">
              Please sign in with your admin credentials to access the dashboard.
            </p>
          </div>

          <div className="space-y-4">
            <Link
              to="/admin/login"
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium text-center block"
            >
              Sign In to Admin Dashboard
            </Link>
            
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-2">Demo Credentials:</p>
              <div className="bg-gray-50 rounded-lg p-3 text-sm">
                <p><strong>Email:</strong> admin@roamy.com</p>
                <p><strong>Password:</strong> admin123</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 text-sm">
            © 2024 Roamy Travel. All rights reserved.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminLanding;









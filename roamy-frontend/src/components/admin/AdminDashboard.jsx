import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { 
  HiChartBar,
  HiUsers,
  HiShoppingBag,
  HiCurrencyDollar,
  HiTrendingUp,
  HiRefresh,
  HiDownload,
  HiClock
} from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import apiService from '../../services/api';
import PackagesManagement from './PackagesManagement';
import UsersManagement from './UsersManagement';
import PricingManagement from './PricingManagement';
import LogsManagement from './LogsManagement';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalPackages: 0,
    totalOrders: 0,
    totalRevenue: 0,
    monthlyRevenue: 0,
    topPackages: [],
    recentUsers: [],
    recentOrders: []
  });

  const tabs = [
    { id: 'overview', label: 'Overview', icon: HiChartBar },
    { id: 'packages', label: 'Packages', icon: HiShoppingBag },
    { id: 'users', label: 'Users', icon: HiUsers },
    { id: 'pricing', label: 'Pricing', icon: HiCurrencyDollar },
    { id: 'analytics', label: 'Analytics', icon: HiTrendingUp },
    { id: 'logs', label: 'Logs', icon: HiClock }
  ];

  useEffect(() => {
    // Only fetch data if user is logged in and is admin
    if (user && user.role === 'admin') {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      console.log('Fetching dashboard data...');
      console.log('User:', user);
      console.log('Token:', localStorage.getItem('token'));
      
      // Try to fetch dashboard stats first
      let dashboardStats = null;
      try {
        dashboardStats = await apiService.getDashboardStats();
        console.log('Dashboard stats:', dashboardStats);
      } catch (error) {
        console.error('Dashboard stats error:', error);
        // Fallback to individual API calls
      }

      // Fetch individual data as fallback
      const [usersResponse, packagesResponse, ordersResponse] = await Promise.all([
        apiService.getUsers().catch(err => {
          console.error('Users API error:', err);
          return { success: false, data: [] };
        }),
        apiService.getAdminPackages().catch(err => {
          console.error('Packages API error:', err);
          return { success: false, data: [] };
        }),
        apiService.getAdminOrders().catch(err => {
          console.error('Orders API error:', err);
          return { success: false, data: [] };
        })
      ]);

      // Use dashboard stats if available, otherwise calculate from individual responses
      const statsData = dashboardStats?.success ? dashboardStats.data : {
        totalUsers: usersResponse.data?.length || 0,
        totalPackages: packagesResponse.data?.length || 0,
        totalOrders: ordersResponse.data?.length || 0,
        totalRevenue: 0,
        monthlyRevenue: 0,
        topPackages: [],
        recentUsers: usersResponse.data?.slice(0, 5) || [],
        recentOrders: ordersResponse.data?.slice(0, 5) || []
      };

      console.log('Stats data:', statsData);
      setStats(statsData);

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Please Login</h1>
          <p className="text-gray-600 dark:text-gray-400">You need to be logged in to access the admin dashboard.</p>
        </div>
      </div>
    );
  }

  if (user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Access Denied</h1>
          <p className="text-gray-600 dark:text-gray-400">You don't have admin privileges to access this dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - Roamy</title>
        <meta name="description" content="Admin dashboard for managing packages, users, and pricing" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
        <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
                <p className="text-gray-600 dark:text-gray-400">Manage your travel platform</p>
            </div>
            <div className="flex items-center space-x-4">
                <button
                  onClick={fetchDashboardData}
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  <HiRefresh className="w-4 h-4 mr-2" />
                  Refresh
              </button>
                <button className="flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200">
                  <HiDownload className="w-4 h-4 mr-2" />
                  Export
              </button>
              </div>
            </div>
          </div>
        </div>

      {/* Navigation Tabs */}
        <div className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex space-x-8">
              {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-3 py-4 text-sm font-medium border-b-2 transition-colors duration-200 ${
                  activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                  <tab.icon className="w-5 h-5 mr-2" />
                  {tab.label}
              </button>
            ))}
            </nav>
          </div>
        </div>

      {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === 'overview' && <OverviewTab stats={stats} formatCurrency={formatCurrency} formatDate={formatDate} />}
          {activeTab === 'packages' && <PackagesManagement />}
          {activeTab === 'users' && <UsersManagement />}
          {activeTab === 'pricing' && <PricingManagement />}
          {activeTab === 'analytics' && <AnalyticsTab stats={stats} formatCurrency={formatCurrency} />}
          {activeTab === 'logs' && <LogsManagement />}
        </div>
      </div>
    </>
  );
};

// Overview Tab Component
const OverviewTab = ({ stats, formatCurrency, formatDate }) => (
  <div className="space-y-6">
    {/* Stats Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
          >
                  <div className="flex items-center">
          <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
            <HiUsers className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                     </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Users</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalUsers}</p>
                    </div>
                  </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
      >
                  <div className="flex items-center">
          <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
            <HiShoppingBag className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Packages</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalPackages}</p>
                    </div>
                  </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
      >
                  <div className="flex items-center">
          <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
            <HiCurrencyDollar className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                    </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Revenue</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(stats.totalRevenue)}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
      >
        <div className="flex items-center">
          <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
            <HiTrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Monthly Revenue</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(stats.monthlyRevenue)}</p>
                    </div>
                  </div>
      </motion.div>
                    </div>

    {/* Charts and Tables */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Top Packages */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Top Packages</h3>
        <div className="space-y-3">
          {stats.topPackages.map((pkg, index) => (
            <div key={pkg.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-sm font-bold text-blue-600 dark:text-blue-400">
                  {index + 1}
                </div>
                <div className="ml-3">
                  <p className="font-medium text-gray-900 dark:text-white">{pkg.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{pkg.location}</p>
                </div>
                          </div>
                            <div className="text-right">
                <p className="font-semibold text-gray-900 dark:text-white">{pkg.orderCount} orders</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{formatCurrency(pkg.price)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Users */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Users</h3>
        <div className="space-y-3">
          {stats.recentUsers.map((user) => (
            <div key={user.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {user.name?.charAt(0)?.toUpperCase()}
                                  </span>
                                </div>
                <div className="ml-3">
                  <p className="font-medium text-gray-900 dark:text-white">{user.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 dark:text-gray-400">{formatDate(user.createdAt)}</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">{user.role}</p>
              </div>
            </div>
          ))}
            </div>
      </div>
    </div>
  </div>
);

// Placeholder components for other tabs

const AnalyticsTab = ({ stats, formatCurrency }) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Analytics</h3>
    <p className="text-gray-600 dark:text-gray-400">Analytics dashboard will be implemented here.</p>
      </div>
    );

export default AdminDashboard;
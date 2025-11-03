import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  HiCurrencyDollar,
  HiRefresh,
  HiSave,
  HiCheckCircle,
  HiXCircle,
  HiTrendingUp,
  HiTrendingDown,
  HiCalculator,
  HiTag,
  HiShoppingBag,
  HiUsers,
  HiChartBar,
  HiX,
  HiClock
} from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import apiService from '../../services/api';
import ActivityLogs from './ActivityLogs';

const PricingManagement = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [globalDiscount, setGlobalDiscount] = useState(0);
  const [showActivityLogs, setShowActivityLogs] = useState(false);
  const [priceMultiplier, setPriceMultiplier] = useState(1);
  const [bulkEditMode, setBulkEditMode] = useState(false);
  const [selectedPackages, setSelectedPackages] = useState(new Set());
  const [editingPackage, setEditingPackage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    setLoading(true);
    try {
      const response = await apiService.getAdminPackages();
      if (response.success) {
        setPackages(response.data);
      } else {
        toast.error('Failed to fetch packages');
      }
    } catch (error) {
      console.error('Error fetching packages:', error);
      toast.error('Error fetching packages');
    } finally {
      setLoading(false);
    }
  };

  const handleGlobalDiscountApply = async () => {
    if (globalDiscount < 0 || globalDiscount > 100) {
      toast.error('Discount must be between 0 and 100');
      return;
    }

    try {
      const response = await apiService.applyGlobalDiscount(globalDiscount);
      if (response.success) {
        toast.success(`Global discount of ${globalDiscount}% applied successfully`);
        fetchPackages();
      } else {
        toast.error('Failed to apply global discount');
      }
    } catch (error) {
      console.error('Error applying global discount:', error);
      toast.error('Error applying global discount');
    }
  };

  const handlePriceMultiplierApply = async () => {
    if (priceMultiplier <= 0) {
      toast.error('Price multiplier must be greater than 0');
      return;
    }

    try {
      const response = await apiService.applyPriceMultiplier(priceMultiplier);
      if (response.success) {
        toast.success(`Price multiplier of ${priceMultiplier}x applied successfully`);
        fetchPackages();
      } else {
        toast.error('Failed to apply price multiplier');
      }
    } catch (error) {
      console.error('Error applying price multiplier:', error);
      toast.error('Error applying price multiplier');
    }
  };

  const handleBulkPriceUpdate = async (newPrice) => {
    if (selectedPackages.size === 0) {
      toast.error('Please select packages to update');
      return;
    }

    try {
      const response = await apiService.bulkUpdatePrices(Array.from(selectedPackages), newPrice);
      if (response.success) {
        toast.success(`Prices updated for ${selectedPackages.size} packages`);
        setSelectedPackages(new Set());
        setBulkEditMode(false);
        fetchPackages();
      } else {
        toast.error('Failed to update prices');
      }
    } catch (error) {
      console.error('Error updating prices:', error);
      toast.error('Error updating prices');
    }
  };

  const handlePackageSelect = (packageId) => {
    const newSelected = new Set(selectedPackages);
    if (newSelected.has(packageId)) {
      newSelected.delete(packageId);
    } else {
      newSelected.add(packageId);
    }
    setSelectedPackages(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedPackages.size === packages.length) {
      setSelectedPackages(new Set());
    } else {
      setSelectedPackages(new Set(packages.map(pkg => pkg.id)));
    }
  };

  const handleEditPackage = (pkg) => {
    setEditingPackage(pkg);
    setIsModalOpen(true);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const calculateDiscountedPrice = (originalPrice, discount) => {
    return originalPrice * (1 - discount / 100);
  };

  const getTotalRevenue = () => {
    return packages.reduce((sum, pkg) => sum + (pkg.price || 0), 0);
  };

  const getAveragePrice = () => {
    return packages.length > 0 ? getTotalRevenue() / packages.length : 0;
  };

  const getPriceRange = () => {
    const prices = packages.map(pkg => pkg.price || 0).filter(price => price > 0);
    if (prices.length === 0) return { min: 0, max: 0 };
    return {
      min: Math.min(...prices),
      max: Math.max(...prices)
    };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Pricing Management</h2>
          <p className="text-gray-600 dark:text-gray-400">Manage package pricing and discounts</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowActivityLogs(!showActivityLogs)}
            className={`flex items-center px-4 py-2 rounded-lg transition-colors duration-200 ${
              showActivityLogs 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            <HiClock className="w-4 h-4 mr-2" />
            Activity Logs
          </button>
          <button
            onClick={fetchPackages}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            <HiRefresh className="w-4 h-4 mr-2" />
            Refresh
          </button>
        </div>
      </div>

      {/* Pricing Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
        >
          <div className="flex items-center">
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
              <HiCurrencyDollar className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatPrice(getTotalRevenue())}
              </p>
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
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <HiCalculator className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Average Price</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatPrice(getAveragePrice())}
              </p>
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
              <HiTrendingUp className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Highest Price</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatPrice(getPriceRange().max)}
              </p>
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
            <div className="p-3 bg-red-100 dark:bg-red-900 rounded-lg">
              <HiTrendingDown className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Lowest Price</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatPrice(getPriceRange().min)}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Global Controls */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Global Pricing Controls</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Global Discount */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-700 dark:text-gray-300">Apply Global Discount</h4>
            <div className="flex space-x-3">
              <div className="flex-1">
                <input
                  type="number"
                  value={globalDiscount}
                  onChange={(e) => setGlobalDiscount(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Discount percentage"
                  min="0"
                  max="100"
                />
              </div>
              <button
                onClick={handleGlobalDiscountApply}
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 flex items-center"
              >
                <HiTag className="w-4 h-4 mr-2" />
                Apply
              </button>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              This will apply a {globalDiscount}% discount to all packages
            </p>
          </div>

          {/* Price Multiplier */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-700 dark:text-gray-300">Apply Price Multiplier</h4>
            <div className="flex space-x-3">
              <div className="flex-1">
                <input
                  type="number"
                  step="0.1"
                  value={priceMultiplier}
                  onChange={(e) => setPriceMultiplier(parseFloat(e.target.value) || 1)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Multiplier (e.g., 1.2 for 20% increase)"
                  min="0.1"
                />
              </div>
              <button
                onClick={handlePriceMultiplierApply}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center"
              >
                <HiCalculator className="w-4 h-4 mr-2" />
                Apply
              </button>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              This will multiply all prices by {priceMultiplier}x
            </p>
          </div>
        </div>
      </div>

      {/* Bulk Edit Controls */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Bulk Edit Mode</h3>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setBulkEditMode(!bulkEditMode)}
              className={`px-4 py-2 rounded-lg transition-colors duration-200 ${
                bulkEditMode
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {bulkEditMode ? 'Exit Bulk Edit' : 'Enter Bulk Edit'}
            </button>
            {bulkEditMode && (
              <button
                onClick={handleSelectAll}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
              >
                {selectedPackages.size === packages.length ? 'Deselect All' : 'Select All'}
              </button>
            )}
          </div>
        </div>

        {bulkEditMode && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {selectedPackages.size} package(s) selected
            </p>
            <div className="flex space-x-3">
              <input
                type="number"
                placeholder="New price for selected packages"
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    const newPrice = parseFloat(e.target.value);
                    if (newPrice > 0) {
                      handleBulkPriceUpdate(newPrice);
                      e.target.value = '';
                    }
                  }
                }}
              />
              <button
                onClick={() => {
                  const input = document.querySelector('input[placeholder="New price for selected packages"]');
                  const newPrice = parseFloat(input.value);
                  if (newPrice > 0) {
                    handleBulkPriceUpdate(newPrice);
                    input.value = '';
                  }
                }}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Update Prices
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Packages List */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Package Pricing</h3>
        </div>
        
        {loading ? (
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading packages...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  {bulkEditMode && (
                    <th className="px-6 py-3 text-left">
                      <input
                        type="checkbox"
                        checked={selectedPackages.size === packages.length}
                        onChange={handleSelectAll}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                    </th>
                  )}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Package
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Current Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Original Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Discount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {packages.map((pkg, index) => (
                  <motion.tr
                    key={pkg.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`hover:bg-gray-50 dark:hover:bg-gray-700 ${
                      selectedPackages.has(pkg.id) ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                    }`}
                  >
                    {bulkEditMode && (
                      <td className="px-6 py-4 whitespace-nowrap">
                        <input
                          type="checkbox"
                          checked={selectedPackages.has(pkg.id)}
                          onChange={() => handlePackageSelect(pkg.id)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                      </td>
                    )}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <img
                            className="h-10 w-10 rounded-lg object-cover"
                            src={pkg.images?.[0]?.url || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100&h=100&fit=crop'}
                            alt={pkg.name}
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {pkg.name}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {pkg.location?.city}, {pkg.location?.country}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-gray-900 dark:text-white">
                        {formatPrice(pkg.price || 0)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {pkg.originalPrice ? formatPrice(pkg.originalPrice) : 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {pkg.discount > 0 ? (
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                            {pkg.discount}% OFF
                          </span>
                        ) : (
                          <span className="text-sm text-gray-400">No discount</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleEditPackage(pkg)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        Edit Price
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Package Price Edit Modal */}
      {isModalOpen && editingPackage && (
        <PackagePriceModal
          package={editingPackage}
          onClose={() => {
            setIsModalOpen(false);
            setEditingPackage(null);
          }}
          onSave={() => {
            setIsModalOpen(false);
            setEditingPackage(null);
            fetchPackages();
          }}
        />
      )}

      {/* Activity Logs Side Panel */}
      <ActivityLogs 
        isOpen={showActivityLogs} 
        onClose={() => setShowActivityLogs(false)} 
      />
    </div>
  );
};

// Package Price Edit Modal
const PackagePriceModal = ({ package: pkg, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    price: pkg?.price || 0,
    originalPrice: pkg?.originalPrice || 0,
    discount: pkg?.discount || 0
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
  };

  const handleSave = async () => {
    try {
      const response = await apiService.updateAdminPackage(pkg.id, formData);
      if (response.success) {
        toast.success('Package pricing updated successfully');
        onSave();
      } else {
        toast.error('Failed to update package pricing');
      }
    } catch (error) {
      console.error('Error updating package pricing:', error);
      toast.error('Error updating package pricing');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Edit Package Pricing</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
          >
            <HiX className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{pkg.name}</h3>
            <p className="text-gray-600 dark:text-gray-400">{pkg.location?.city}, {pkg.location?.country}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Current Price (₹)
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="Enter current price"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Original Price (₹)
            </label>
            <input
              type="number"
              name="originalPrice"
              value={formData.originalPrice}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="Enter original price"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Discount (%)
            </label>
            <input
              type="number"
              name="discount"
              value={formData.discount}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="Enter discount percentage"
              min="0"
              max="100"
            />
          </div>

          {formData.originalPrice > 0 && formData.discount > 0 && (
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Price Preview</h4>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Original Price:</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {formatPrice(formData.originalPrice)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Discount ({formData.discount}%):</span>
                  <span className="text-sm font-medium text-red-600">
                    -{formatPrice(formData.originalPrice * formData.discount / 100)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-gray-300 dark:border-gray-600 pt-1">
                  <span className="text-sm font-medium text-gray-900 dark:text-white">Final Price:</span>
                  <span className="text-sm font-bold text-green-600">
                    {formatPrice(formData.originalPrice * (1 - formData.discount / 100))}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-3 p-6 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Save Changes
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PricingManagement;

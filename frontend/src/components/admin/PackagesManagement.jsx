import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiPlus,
  HiPencil,
  HiTrash,
  HiSearch,
  HiUpload,
  HiX,
  HiShoppingBag,
  HiDownload,
  HiRefresh,
  HiSortAscending,
  HiSortDescending,
  HiViewGrid,
  HiViewList,
  HiLocationMarker,
  HiCalendar,
  HiStar
} from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import apiService from '../../services/api';
import { usePackages } from '../../contexts/PackageContext';

const PackagesManagement = () => {
  const { 
    packages, 
    loading, 
    deletePackage, 
    refreshPackages,
    updatePackagesGlobally
  } = usePackages();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('DESC');
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPackage, setEditingPackage] = useState(null);
  const [exporting, setExporting] = useState(false);

  const categories = ['All', 'Beach', 'Mountain', 'City', 'Adventure', 'Cultural', 'Wildlife'];
  const sortOptions = [
    { value: 'createdAt', label: 'Date Created' },
    { value: 'name', label: 'Name' },
    { value: 'price', label: 'Price' },
    { value: 'ratings_average', label: 'Rating' },
    { value: 'category', label: 'Category' }
  ];

  const handleDeletePackage = async (packageId) => {
    if (window.confirm('Are you sure you want to delete this package?')) {
      try {
        const result = await deletePackage(packageId);
        if (result.success) {
          toast.success('Package deleted successfully');
          // Trigger global sync
          updatePackagesGlobally();
        } else {
          toast.error(result.message || 'Failed to delete package');
        }
      } catch (error) {
        console.error('Error deleting package:', error);
        toast.error('Error deleting package');
      }
    }
  };

  const handleEditPackage = (pkg) => {
    setEditingPackage(pkg);
    setIsModalOpen(true);
  };

  const handleAddPackage = () => {
    setEditingPackage(null);
    setIsModalOpen(true);
  };

  const handleExport = async (format = 'json') => {
    try {
      setExporting(true);
      await apiService.exportPackages(format, filterCategory);
      toast.success(`Packages exported as ${format.toUpperCase()}`);
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export packages');
    } finally {
      setExporting(false);
    }
  };

  const handleRefresh = async () => {
    try {
      await refreshPackages();
      toast.success('Packages refreshed successfully');
    } catch (error) {
      console.error('Refresh error:', error);
      toast.error('Failed to refresh packages');
    }
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'ASC' ? 'DESC' : 'ASC');
    } else {
      setSortBy(field);
      setSortOrder('ASC');
    }
  };

  const filteredAndSortedPackages = packages
    .filter(pkg => {
      const matchesSearch = pkg.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           pkg.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           pkg.location_city?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           pkg.location_country?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === 'All' || pkg.category?.toLowerCase() === filterCategory.toLowerCase();
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];
      
      if (sortBy === 'price' || sortBy === 'ratings_average') {
        aValue = parseFloat(aValue) || 0;
        bValue = parseFloat(bValue) || 0;
      }
      
      if (sortOrder === 'ASC') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy': return 'text-green-500 bg-green-100 dark:bg-green-900';
      case 'medium': return 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900';
      case 'hard': return 'text-red-500 bg-red-100 dark:bg-red-900';
      default: return 'text-gray-500 bg-gray-100 dark:bg-gray-900';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Packages Management</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your travel packages • {packages.length} total packages
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors duration-200 ${
                viewMode === 'grid' 
                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <HiViewGrid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors duration-200 ${
                viewMode === 'list' 
                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <HiViewList className="w-5 h-5" />
            </button>
          </div>
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 disabled:opacity-50"
          >
            <HiRefresh className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleExport('json')}
              disabled={exporting}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 disabled:opacity-50"
            >
              <HiDownload className="w-4 h-4 mr-2" />
              {exporting ? 'Exporting...' : 'Export JSON'}
            </button>
            <button
              onClick={() => handleExport('csv')}
              disabled={exporting}
              className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200 disabled:opacity-50"
            >
              <HiDownload className="w-4 h-4 mr-2" />
              {exporting ? 'Exporting...' : 'Export CSV'}
            </button>
          </div>
          <button
            onClick={handleAddPackage}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            <HiPlus className="w-4 h-4 mr-2" />
            Add Package
          </button>
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative">
            <HiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search packages..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            />
          </div>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          >
            {sortOptions.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleSort(sortBy)}
              className="flex items-center justify-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
            >
              {sortOrder === 'ASC' ? <HiSortAscending className="w-4 h-4 mr-2" /> : <HiSortDescending className="w-4 h-4 mr-2" />}
              {sortOrder === 'ASC' ? 'Ascending' : 'Descending'}
            </button>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
          <span>
            Showing {filteredAndSortedPackages.length} of {packages.length} packages
          </span>
          <span>
            Last updated: {new Date().toLocaleTimeString()}
          </span>
        </div>
      </div>

      {/* Packages Display */}
      {loading ? (
        <div className={`${viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}`}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 animate-pulse">
              <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-lg mb-4"></div>
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
          {filteredAndSortedPackages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={pkg.images?.[0]?.url || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop'}
                  alt={pkg.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 flex space-x-2">
                  <button
                    onClick={() => handleEditPackage(pkg)}
                    className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors duration-200"
                  >
                    <HiPencil className="w-4 h-4 text-white" />
                  </button>
                  <button
                    onClick={() => handleDeletePackage(pkg.id)}
                    className="p-2 bg-red-500/20 backdrop-blur-sm rounded-full hover:bg-red-500/30 transition-colors duration-200"
                  >
                    <HiTrash className="w-4 h-4 text-white" />
                  </button>
                </div>
                {pkg.discount && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {pkg.discount}% OFF
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-1">
                    {pkg.name}
                  </h3>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(pkg.difficulty)}`}>
                    {pkg.difficulty || 'Easy'}
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
                    <HiLocationMarker className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="line-clamp-1">{pkg.location?.city}, {pkg.location?.country}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
                    <HiCalendar className="w-4 h-4 mr-2 text-blue-500" />
                    <span>{pkg.duration?.days} days / {pkg.duration?.nights} nights</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
                    <HiStar className="w-4 h-4 mr-2 text-yellow-500" />
                    <span>{(parseFloat(pkg.ratings_average) || 0).toFixed(1)} ({pkg.ratings_count || 0} reviews)</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatPrice(pkg.price)}
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEditPackage(pkg)}
                      className="p-2 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors duration-200"
                    >
                      <HiPencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeletePackage(pkg.id)}
                      className="p-2 bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-800 transition-colors duration-200"
                    >
                      <HiTrash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {filteredAndSortedPackages.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
            <HiShoppingBag className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
            No packages found
          </h3>
          <p className="text-gray-500 dark:text-gray-500 mb-4">
            {searchTerm || filterCategory !== 'All' 
              ? 'Try adjusting your search criteria or filters'
              : 'Get started by adding your first package'
            }
          </p>
          <button
            onClick={handleAddPackage}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Add Package
          </button>
        </div>
      )}

      {/* Package Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <PackageModal
            package={editingPackage}
            onClose={() => {
              setIsModalOpen(false);
              setEditingPackage(null);
            }}
            onSave={() => {
              setIsModalOpen(false);
              setEditingPackage(null);
              refreshPackages();
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// Package Modal Component
const PackageModal = ({ package: pkg, onClose, onSave }) => {
  const { addPackage, updatePackage } = usePackages();
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    name: pkg?.name || '',
    description: pkg?.description || '',
    shortDescription: pkg?.shortDescription || '',
    price: pkg?.price || '',
    originalPrice: pkg?.originalPrice || '',
    discount: pkg?.discount || 0,
    category: pkg?.category || 'beach',
    type: pkg?.type || 'package',
    difficulty: pkg?.difficulty || 'Easy',
    duration: {
      days: pkg?.duration?.days || 7,
      nights: pkg?.duration?.nights || 6
    },
    location_city: pkg?.location_city || pkg?.location?.city || '',
    location_country: pkg?.location_country || pkg?.location?.country || '',
    location_state: pkg?.location_state || pkg?.location?.state || '',
    location_lat: pkg?.location_lat || pkg?.location?.coordinates?.lat || '',
    location_lng: pkg?.location_lng || pkg?.location?.coordinates?.lng || '',
    highlights: pkg?.highlights || [],
    included: pkg?.included || [],
    excluded: pkg?.excluded || [],
    maxGroupSize: pkg?.maxGroupSize || 16,
    season: pkg?.season || 'Spring, Summer, Fall',
    isPopular: pkg?.isPopular || false,
    limitedSeats: pkg?.limitedSeats || false,
    images: pkg?.images || []
  });

  const [newHighlight, setNewHighlight] = useState('');
  const [newIncluded, setNewIncluded] = useState('');
  const [newExcluded, setNewExcluded] = useState('');

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    setUploading(true);
    
    try {
      const uploadPromises = files.map(async (file) => {
        const formData = new FormData();
        formData.append('image', file);
        
        // Simulate upload - replace with actual API call
        return {
          id: Date.now() + Math.random(),
          url: URL.createObjectURL(file),
          filename: file.name,
          size: file.size
        };
      });

      const uploadedImages = await Promise.all(uploadPromises);
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, ...uploadedImages]
      }));
      
      toast.success(`${files.length} image(s) uploaded successfully`);
    } catch (error) {
      console.error('Error uploading images:', error);
      toast.error('Error uploading images');
    } finally {
      setUploading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === 'checkbox' ? checked : value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };


  const handleSave = async () => {
    try {
      // Transform form data to match backend expectations
      const packageData = {
        ...formData,
        // Ensure required fields are present
        type: formData.type || 'package',
        location_city: formData.location_city || '',
        location_country: formData.location_country || '',
        location_state: formData.location_state || '',
        location_lat: formData.location_lat || null,
        location_lng: formData.location_lng || null,
        // Convert duration to the format expected by backend
        duration_days: formData.duration?.days || 7,
        duration_nights: formData.duration?.nights || 6,
        // Ensure arrays are properly formatted
        highlights: Array.isArray(formData.highlights) ? formData.highlights : [],
        included: Array.isArray(formData.included) ? formData.included : [],
        excluded: Array.isArray(formData.excluded) ? formData.excluded : [],
        // Convert boolean fields
        is_active: true,
        is_featured: formData.isPopular || false,
        // Remove nested location object if it exists
        location: undefined
      };

      console.log('📦 Sending package data:', packageData);

      if (pkg) {
        // Update existing package
        const result = await updatePackage(pkg.id, packageData);
        if (result.success) {
          toast.success('Package updated successfully');
          onSave();
        } else {
          toast.error(result.message || 'Failed to update package');
        }
      } else {
        // Create new package
        const result = await addPackage(packageData);
        if (result.success) {
          toast.success('Package created successfully');
          onSave();
        } else {
          toast.error(result.message || 'Failed to create package');
        }
      }
    } catch (error) {
      console.error('💥 Error saving package:', error);
      toast.error(`Error saving package: ${error.message}`);
    }
  };

  const addToList = (listName, value, setter) => {
    if (value.trim()) {
      setFormData(prev => ({
        ...prev,
        [listName]: [...prev[listName], value.trim()]
      }));
      setter('');
    }
  };

  const removeFromList = (listName, index) => {
    setFormData(prev => ({
      ...prev,
      [listName]: prev[listName].filter((_, i) => i !== index)
    }));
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
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {pkg ? 'Edit Package' : 'Add New Package'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
          >
            <HiX className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Basic Information</h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Package Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Enter package name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Short Description
                </label>
                <textarea
                  name="shortDescription"
                  value={formData.shortDescription}
                  onChange={handleInputChange}
                  rows="2"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Brief description"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Full Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Detailed description"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    required
                  >
                    <option value="adventure">Adventure</option>
                    <option value="beach">Beach</option>
                    <option value="mountain">Mountain</option>
                    <option value="city">City</option>
                    <option value="cultural">Cultural</option>
                    <option value="wildlife">Wildlife</option>
                    <option value="luxury">Luxury</option>
                    <option value="budget">Budget</option>
                    <option value="family">Family</option>
                    <option value="honeymoon">Honeymoon</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Type *
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    required
                  >
                    <option value="tour">Tour</option>
                    <option value="hotel">Hotel</option>
                    <option value="flight">Flight</option>
                    <option value="package">Package</option>
                    <option value="activity">Activity</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Difficulty
                  </label>
                  <select
                    name="difficulty"
                    value={formData.difficulty}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Pricing & Location */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Pricing & Location</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Price (₹)
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Original Price (₹)
                  </label>
                  <input
                    type="number"
                    name="originalPrice"
                    value={formData.originalPrice}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Discount (%)
                  </label>
                  <input
                    type="number"
                    name="discount"
                    value={formData.discount}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Max Group Size
                  </label>
                  <input
                    type="number"
                    name="maxGroupSize"
                    value={formData.maxGroupSize}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="16"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    name="location_city"
                    value={formData.location_city}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="Enter city"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Country *
                  </label>
                  <input
                    type="text"
                    name="location_country"
                    value={formData.location_country}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="Enter country"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Days
                  </label>
                  <input
                    type="number"
                    name="duration.days"
                    value={formData.duration.days}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="7"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Nights
                  </label>
                  <input
                    type="number"
                    name="duration.nights"
                    value={formData.duration.nights}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="6"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Highlights, Included, Excluded */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Highlights */}
            <div>
              <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Highlights</h4>
              <div className="space-y-2">
                <div className="flex">
                  <input
                    type="text"
                    value={newHighlight}
                    onChange={(e) => setNewHighlight(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addToList('highlights', newHighlight, setNewHighlight)}
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="Add highlight"
                  />
                  <button
                    onClick={() => addToList('highlights', newHighlight, setNewHighlight)}
                    className="px-3 py-2 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700 transition-colors duration-200"
                  >
                    <HiPlus className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-1">
                  {formData.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 rounded px-3 py-2">
                      <span className="text-sm text-gray-700 dark:text-gray-300">{highlight}</span>
                      <button
                        onClick={() => removeFromList('highlights', index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <HiX className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Included */}
            <div>
              <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Included</h4>
              <div className="space-y-2">
                <div className="flex">
                  <input
                    type="text"
                    value={newIncluded}
                    onChange={(e) => setNewIncluded(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addToList('included', newIncluded, setNewIncluded)}
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="Add included item"
                  />
                  <button
                    onClick={() => addToList('included', newIncluded, setNewIncluded)}
                    className="px-3 py-2 bg-green-600 text-white rounded-r-lg hover:bg-green-700 transition-colors duration-200"
                  >
                    <HiPlus className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-1">
                  {formData.included.map((item, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 rounded px-3 py-2">
                      <span className="text-sm text-gray-700 dark:text-gray-300">{item}</span>
                      <button
                        onClick={() => removeFromList('included', index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <HiX className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Excluded */}
            <div>
              <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Not Included</h4>
              <div className="space-y-2">
                <div className="flex">
                  <input
                    type="text"
                    value={newExcluded}
                    onChange={(e) => setNewExcluded(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addToList('excluded', newExcluded, setNewExcluded)}
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="Add excluded item"
                  />
                  <button
                    onClick={() => addToList('excluded', newExcluded, setNewExcluded)}
                    className="px-3 py-2 bg-red-600 text-white rounded-r-lg hover:bg-red-700 transition-colors duration-200"
                  >
                    <HiPlus className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-1">
                  {formData.excluded.map((item, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 rounded px-3 py-2">
                      <span className="text-sm text-gray-700 dark:text-gray-300">{item}</span>
                      <button
                        onClick={() => removeFromList('excluded', index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <HiX className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Image Upload */}
          <div className="mt-6">
            <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-2">Images</h4>
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label
                htmlFor="image-upload"
                className="cursor-pointer flex flex-col items-center"
              >
                <HiUpload className="w-12 h-12 text-gray-400 mb-2" />
                <p className="text-gray-600 dark:text-gray-400">
                  {uploading ? 'Uploading...' : 'Click to upload images or drag and drop'}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                  PNG, JPG, GIF up to 10MB each
                </p>
              </label>
            </div>
            
            {/* Display uploaded images */}
            {formData.images.length > 0 && (
              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                {formData.images.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={image.url}
                      alt={`Upload ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => setFormData(prev => ({
                        ...prev,
                        images: prev.images.filter((_, i) => i !== index)
                      }))}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <HiX className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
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
            {pkg ? 'Update Package' : 'Create Package'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PackagesManagement;

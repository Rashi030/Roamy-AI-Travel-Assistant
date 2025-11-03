import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  HiFilter, 
  HiSearch, 
  HiLocationMarker, 
  HiTag, 
  HiStar,
  HiSortAscending,
  HiSortDescending
} from 'react-icons/hi';
import EnhancedPackageCard from './EnhancedPackageCard';
import PackageDetailsModal from './PackageDetailsModal';
import { usePackages } from '../../contexts/PackageContext';
import { toast } from 'react-hot-toast';

const EnhancedPackagesGrid = () => {
  const { packages, loading, getPackagesByCategory, searchPackages } = usePackages();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [sortBy, setSortBy] = useState('popularity');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showFilters, setShowFilters] = useState(false);
  const [wishlist, setWishlist] = useState(new Set());
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Get unique tags and locations for filters
  const availableTags = ['All', ...new Set(packages.map(pkg => pkg.category).filter(Boolean))];
  const availableLocations = ['All', ...new Set(packages.map(pkg => pkg.location_country).filter(Boolean))];

  // Filter and sort packages
  const filteredPackages = useMemo(() => {
    let filtered = [...packages];

    // Search filter
    if (searchTerm) {
      filtered = searchPackages(searchTerm);
    }

    // Tag filter
    if (selectedTag !== 'All') {
      filtered = filtered.filter(pkg => pkg.category?.toLowerCase() === selectedTag.toLowerCase());
    }

    // Location filter
    if (selectedLocation !== 'All') {
      filtered = filtered.filter(pkg => pkg.location_country?.toLowerCase().includes(selectedLocation.toLowerCase()));
    }

    // Sort packages
    filtered.sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'price':
          comparison = (a.price || 0) - (b.price || 0);
          break;
        case 'rating':
          comparison = (a.ratings_average || 0) - (b.ratings_average || 0);
          break;
        case 'discount':
          comparison = (a.discount || 0) - (b.discount || 0);
          break;
        case 'name':
          comparison = (a.name || '').localeCompare(b.name || '');
          break;
        case 'popularity':
        default:
          comparison = (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
          break;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [packages, searchTerm, selectedTag, selectedLocation, sortBy, sortOrder, searchPackages]);

  const handleAddToWishlist = (packageId, isWishlisted) => {
    const newWishlist = new Set(wishlist);
    if (isWishlisted) {
      newWishlist.add(packageId);
      toast.success('Added to wishlist!');
    } else {
      newWishlist.delete(packageId);
      toast.success('Removed from wishlist!');
    }
    setWishlist(newWishlist);
  };

  const handleBookNow = (packageData) => {
    toast.success(`Booking ${packageData.name} - Redirecting to booking page...`);
    // Here you would typically redirect to a booking page or open a booking modal
    console.log('Booking package:', packageData);
  };

  const handleViewDetails = (packageData) => {
    setSelectedPackage(packageData);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPackage(null);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedTag('All');
    setSelectedLocation('All');
    setSortBy('popularity');
    setSortOrder('desc');
  };

  const getSortIcon = () => {
    return sortOrder === 'asc' ? <HiSortAscending className="w-4 h-4" /> : <HiSortDescending className="w-4 h-4" />;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Discover Amazing Travel Packages
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Explore the world with our carefully curated travel experiences. From tropical beaches to mountain adventures, find your perfect getaway.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8">
          {/* Search Bar */}
          <div className="relative mb-6">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <HiSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search destinations, packages, or activities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Filter Toggle */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
            >
              <HiFilter className="w-4 h-4 mr-2" />
              Filters
            </button>
            
            <div className="flex items-center space-x-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="popularity">Popularity</option>
                <option value="price">Price</option>
                <option value="rating">Rating</option>
                <option value="discount">Discount</option>
                <option value="name">Name</option>
              </select>
              
              <button
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="p-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
                title={`Sort ${sortOrder === 'asc' ? 'Descending' : 'Ascending'}`}
              >
                {getSortIcon()}
              </button>
            </div>
          </div>

          {/* Expandable Filters */}
          <motion.div
            initial={false}
            animate={{ height: showFilters ? 'auto' : 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              {/* Tag Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <HiTag className="w-4 h-4 inline mr-1" />
                  Category
                </label>
                <select
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {availableTags.map(tag => (
                    <option key={tag} value={tag}>{tag}</option>
                  ))}
                </select>
              </div>

              {/* Location Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <HiLocationMarker className="w-4 h-4 inline mr-1" />
                  Country
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {availableLocations.map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>

              {/* Clear Filters */}
              <div className="flex items-end">
                <button
                  onClick={clearFilters}
                  className="w-full px-4 py-2 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-lg hover:bg-red-200 dark:hover:bg-red-800 transition-colors duration-200"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Results Summary */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-gray-600 dark:text-gray-400">
            Showing {filteredPackages.length} of {packages.length} packages
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center">
              <HiStar className="w-4 h-4 text-yellow-500 mr-1" />
              {packages.filter(pkg => pkg.isFeatured).length} Featured
            </div>
            <div className="flex items-center">
              <HiTag className="w-4 h-4 text-green-500 mr-1" />
              {packages.filter(pkg => pkg.discount > 0).length} On Sale
            </div>
          </div>
        </div>

        {/* Packages Grid */}
        {filteredPackages.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
              <HiSearch className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No packages found
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Try adjusting your search criteria or filters
            </p>
            <button
              onClick={clearFilters}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPackages.map((packageData, index) => (
              <motion.div
                key={packageData.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <EnhancedPackageCard
                  packageData={packageData}
                  onAddToWishlist={handleAddToWishlist}
                  onBookNow={handleBookNow}
                  onViewDetails={handleViewDetails}
                />
              </motion.div>
            ))}
          </div>
        )}

        {/* Quick Stats */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">{packages.length}</div>
              <div className="text-blue-100">Total Packages</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">{availableLocations.length - 1}</div>
              <div className="text-blue-100">Countries</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">{availableTags.length - 1}</div>
              <div className="text-blue-100">Categories</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">4.7</div>
              <div className="text-blue-100">Average Rating</div>
            </div>
          </div>
        </div>

        {/* Package Details Modal */}
        <PackageDetailsModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          packageData={selectedPackage}
          onAddToWishlist={handleAddToWishlist}
          onBookNow={handleBookNow}
        />
      </div>
    </div>
  );
};

export default EnhancedPackagesGrid;

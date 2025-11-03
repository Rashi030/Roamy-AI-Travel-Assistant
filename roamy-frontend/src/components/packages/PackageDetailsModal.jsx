import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiX, 
  HiLocationMarker, 
  HiCalendar, 
  HiStar, 
  HiUsers, 
  HiClock,
  HiCheckCircle,
  HiXCircle,
  HiMap,
  HiHeart,
  HiCurrencyDollar,
  HiTag
} from 'react-icons/hi';

const PackageDetailsModal = ({ isOpen, onClose, packageData, onAddToWishlist, onBookNow }) => {
  if (!isOpen || !packageData) return null;

  const {
    id,
    name,
    location,
    duration,
    rating,
    reviewCount,
    price,
    originalPrice,
    discount,
    tag,
    image,
    description,
    highlights,
    included,
    excluded,
    maxGroupSize,
    difficulty,
    season,
    isPopular,
    limitedSeats,
    coordinates
  } = packageData;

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

  const getTagColor = (tag) => {
    switch (tag?.toLowerCase()) {
      case 'beach': return 'from-blue-500 to-cyan-500';
      case 'mountain': return 'from-green-500 to-emerald-500';
      case 'city': return 'from-purple-500 to-pink-500';
      case 'adventure': return 'from-orange-500 to-red-500';
      case 'cultural': return 'from-indigo-500 to-purple-500';
      case 'wildlife': return 'from-yellow-500 to-orange-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="relative">
            <img
              src={image}
              alt={name}
              className="w-full h-64 object-cover"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {discount > 0 && (
                <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                  {discount}% OFF
                </div>
              )}
              {isPopular && (
                <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                  Popular
                </div>
              )}
              {limitedSeats && (
                <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                  Limited Seats
                </div>
              )}
            </div>

            {/* Tag */}
            <div className="absolute top-4 right-16">
              <div className={`bg-gradient-to-r ${getTagColor(tag)} text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg`}>
                {tag}
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors duration-200"
            >
              <HiX className="w-6 h-6 text-white" />
            </button>

            {/* Title */}
            <div className="absolute bottom-4 left-4 right-4">
              <h2 className="text-3xl font-bold text-white mb-2">{name}</h2>
              <div className="flex items-center text-white/90">
                <HiLocationMarker className="w-5 h-5 mr-2" />
                <span className="text-lg">{location}</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 max-h-[60vh] overflow-y-auto">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="flex items-center text-gray-600 dark:text-gray-400">
                <HiCalendar className="w-5 h-5 mr-2 text-blue-500" />
                <span>{duration}</span>
              </div>
              <div className="flex items-center text-gray-600 dark:text-gray-400">
                <HiStar className="w-5 h-5 mr-2 text-yellow-500" />
                <span>{rating} ({reviewCount} reviews)</span>
              </div>
              {difficulty && (
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(difficulty)}`}>
                  {difficulty}
                </div>
              )}
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">About This Package</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{description}</p>
            </div>

            {/* Highlights */}
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <HiCheckCircle className="w-6 h-6 text-green-500 mr-2" />
                Highlights
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {highlights?.map((highlight, index) => (
                  <div key={index} className="flex items-start text-gray-600 dark:text-gray-400">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Included/Excluded */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {included && included.length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                    <HiCheckCircle className="w-5 h-5 text-green-500 mr-2" />
                    Included
                  </h4>
                  <ul className="space-y-2">
                    {included.map((item, index) => (
                      <li key={index} className="flex items-start text-gray-600 dark:text-gray-400 text-sm">
                        <HiCheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {excluded && excluded.length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                    <HiXCircle className="w-5 h-5 text-red-500 mr-2" />
                    Not Included
                  </h4>
                  <ul className="space-y-2">
                    {excluded.map((item, index) => (
                      <li key={index} className="flex items-start text-gray-600 dark:text-gray-400 text-sm">
                        <HiXCircle className="w-4 h-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              {maxGroupSize && (
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <HiUsers className="w-5 h-5 mr-2 text-blue-500" />
                  <span className="text-sm">Max {maxGroupSize} people</span>
                </div>
              )}
              {season && (
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <HiCalendar className="w-5 h-5 mr-2 text-blue-500" />
                  <span className="text-sm">Best in {season}</span>
                </div>
              )}
              {coordinates && (
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <HiMap className="w-5 h-5 mr-2 text-blue-500" />
                  <span className="text-sm">Map Available</span>
                </div>
              )}
            </div>

            {/* Price Breakdown */}
            {originalPrice && originalPrice > price && (
              <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg p-4 mb-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                  <HiCurrencyDollar className="w-5 h-5 text-green-500 mr-2" />
                  Price Breakdown
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Original Price:</span>
                    <span className="line-through">{formatPrice(originalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-green-600 font-semibold">
                    <span>Discount ({discount}%):</span>
                    <span>-{formatPrice(originalPrice - price)}</span>
                  </div>
                  <div className="flex justify-between text-gray-900 dark:text-white font-bold text-xl border-t border-gray-300 dark:border-gray-600 pt-2">
                    <span>Final Price:</span>
                    <span className="text-green-600">{formatPrice(price)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-700">
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatPrice(price)}
                {originalPrice && originalPrice > price && (
                  <span className="text-lg text-gray-500 line-through ml-2">
                    {formatPrice(originalPrice)}
                  </span>
                )}
              </div>
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onAddToWishlist?.(id, true)}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors duration-200 flex items-center"
                >
                  <HiHeart className="w-4 h-4 mr-2" />
                  Wishlist
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onBookNow?.(packageData)}
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl font-medium"
                >
                  Book Now
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PackageDetailsModal;



import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiLocationMarker, 
  HiCalendar, 
  HiStar, 
  HiHeart, 
  HiEye,
  HiMap,
  HiClock,
  HiUsers,
  HiCheckCircle,
  HiX
} from 'react-icons/hi';

const EnhancedPackageCard = ({ packageData, onAddToWishlist, onBookNow, onViewDetails }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const {
    id,
    name,
    location_city,
    location_country,
    duration_days,
    duration_nights,
    ratings_average,
    ratings_count,
    price,
    originalPrice,
    discount,
    category,
    images,
    description,
    highlights,
    included,
    excluded,
    maxGroupSize,
    difficulty,
    season,
    isFeatured,
    coordinates
  } = packageData;

  // Create derived values for compatibility
  const location = `${location_city}, ${location_country}`;
  const duration = `${duration_days} days / ${duration_nights} nights`;
  const rating = ratings_average || 0;
  const reviewCount = ratings_count || 0;
  const tag = category;
  const image = images?.[0]?.url || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop';
  const isPopular = isFeatured;
  const limitedSeats = maxGroupSize && maxGroupSize <= 10;

  const handleWishlistToggle = () => {
    setIsWishlisted(!isWishlisted);
    if (onAddToWishlist) {
      onAddToWishlist(id, !isWishlisted);
    }
  };

  const handleBookNow = () => {
    if (onBookNow) {
      onBookNow(packageData);
    }
  };

  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails(packageData);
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
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
    >
      {/* Image Section */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {discount > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg"
            >
              {discount}% OFF
            </motion.div>
          )}
          {isPopular && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg"
            >
              Popular
            </motion.div>
          )}
          {limitedSeats && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg"
            >
              Limited Seats
            </motion.div>
          )}
        </div>

        {/* Tag */}
        <div className="absolute top-4 right-4">
          <div className={`bg-gradient-to-r ${getTagColor(tag)} text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg`}>
            {tag}
          </div>
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-4 right-16 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors duration-200"
        >
          <HiHeart 
            className={`w-5 h-5 ${isWishlisted ? 'text-red-500 fill-current' : 'text-white'}`} 
          />
        </button>
      </div>

      {/* Content Section */}
      <div className="p-6">
        {/* Title and Location */}
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
            {name}
          </h3>
          <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
            <HiLocationMarker className="w-4 h-4 mr-1 text-blue-500" />
            <span>{location}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
          {description}
        </p>

        {/* Duration and Difficulty */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
            <HiCalendar className="w-4 h-4 mr-1 text-blue-500" />
            <span>{duration}</span>
          </div>
          {difficulty && (
            <div className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(difficulty)}`}>
              {difficulty}
            </div>
          )}
        </div>

        {/* Rating and Price */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <HiStar className="w-4 h-4 text-yellow-500 mr-1" />
            <span className="text-gray-900 dark:text-white font-semibold">
              {rating}
            </span>
            <span className="text-gray-500 dark:text-gray-400 text-sm ml-1">
              ({reviewCount} reviews)
            </span>
          </div>
          <div className="text-right">
            {originalPrice && originalPrice > price && (
              <div className="text-sm text-gray-500 dark:text-gray-400 line-through">
                {formatPrice(originalPrice)}
              </div>
            )}
            <div className="text-xl font-bold text-gray-900 dark:text-white">
              {formatPrice(price)}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleViewDetails}
            className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 flex items-center justify-center"
          >
            <HiEye className="w-4 h-4 mr-2" />
            View Details
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleBookNow}
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Book Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default EnhancedPackageCard;

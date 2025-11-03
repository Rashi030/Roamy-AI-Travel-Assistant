import React, { useState } from 'react';
import { 
  HiX, 
  HiPencil, 
  HiClock, 
  HiCurrencyDollar, 
  HiUsers, 
  HiStar,
  HiCalendar,
  HiTag,
  HiCheckCircle,
  HiXCircle,
  HiChevronDown,
  HiChevronUp,
  HiPhotograph,
  HiLocationMarker,
  HiPhone,
  HiMail
} from 'react-icons/hi';

const PackageDetailView = ({ package: packageData, onClose, onEdit }) => {
  const [expandedSections, setExpandedSections] = useState({
    itinerary: true,
    tripPlan: false,
    inclusions: false,
    images: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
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
    const colors = {
      easy: 'bg-green-100 text-green-800',
      moderate: 'bg-yellow-100 text-yellow-800',
      challenging: 'bg-orange-100 text-orange-800',
      expert: 'bg-red-100 text-red-800'
    };
    return colors[difficulty] || colors.easy;
  };

  const getFitnessLevelColor = (level) => {
    const colors = {
      low: 'bg-green-100 text-green-800',
      moderate: 'bg-yellow-100 text-yellow-800',
      high: 'bg-orange-100 text-orange-800',
      extreme: 'bg-red-100 text-red-800'
    };
    return colors[level] || colors.low;
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-4 mx-auto p-5 border w-11/12 max-w-6xl shadow-lg rounded-md bg-white max-h-[95vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h2 className="text-3xl font-bold text-gray-900">{packageData.name}</h2>
              {packageData.isFeatured && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                  <HiStar className="mr-1 h-4 w-4" />
                  Featured
                </span>
              )}
            </div>
            <div className="flex items-center space-x-4 text-gray-600">
              <div className="flex items-center">
                <HiLocationMarker className="h-4 w-4 mr-1" />
                <span>{packageData.location?.city}, {packageData.location?.country}</span>
              </div>
              <div className="flex items-center">
                <HiClock className="h-4 w-4 mr-1" />
                <span>{packageData.duration?.days} days</span>
                {packageData.duration?.nights && <span>, {packageData.duration.nights} nights</span>}
              </div>
              <div className="flex items-center">
                <HiUsers className="h-4 w-4 mr-1" />
                <span>Max {packageData.maxGroupSize} people</span>
              </div>
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={onEdit}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            >
              <HiPencil className="mr-2 h-4 w-4" />
              Edit
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <HiX className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Main Image */}
        {packageData.images && packageData.images.length > 0 && (
          <div className="mb-6">
            <img
              src={packageData.images[0].url}
              alt={packageData.name}
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>
        )}

        {/* Price and Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center mb-2">
              <HiCurrencyDollar className="h-5 w-5 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Price</span>
            </div>
            <div className="text-2xl font-bold text-blue-600">
              {formatPrice(packageData.price)}
            </div>
            {packageData.originalPrice && packageData.originalPrice > packageData.price && (
              <div className="text-sm text-gray-500 line-through">
                {formatPrice(packageData.originalPrice)}
              </div>
            )}
            {packageData.discount && (
              <div className="text-sm text-green-600 font-medium">
                {packageData.discount}% off
              </div>
            )}
          </div>

          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center mb-2">
              <HiTag className="h-5 w-5 text-green-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Category</span>
            </div>
            <div className="text-lg font-semibold text-green-600 capitalize">
              {packageData.category}
            </div>
            <div className="text-sm text-gray-600 capitalize">
              {packageData.type}
            </div>
          </div>

          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="flex items-center mb-2">
              <HiUsers className="h-5 w-5 text-purple-600 mr-2" />
              <span className="text-sm font-medium text-gray-700">Group Size</span>
            </div>
            <div className="text-lg font-semibold text-purple-600">
              {packageData.tripPlan?.groupSize?.min || 1} - {packageData.tripPlan?.groupSize?.max || packageData.maxGroupSize} people
            </div>
            <div className="text-sm text-gray-600">
              Min age: {packageData.tripPlan?.ageRestriction?.min || packageData.minAge || 0}
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
          <p className="text-gray-700 leading-relaxed">{packageData.description}</p>
          {packageData.shortDescription && (
            <p className="text-gray-600 mt-2 italic">"{packageData.shortDescription}"</p>
          )}
        </div>

        {/* Highlights */}
        {packageData.highlights && packageData.highlights.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Highlights</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {packageData.highlights.map((highlight, index) => (
                <div key={index} className="flex items-center text-gray-700">
                  <HiCheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Inclusions & Exclusions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {packageData.included && packageData.included.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Included</h3>
              <div className="space-y-2">
                {packageData.included.map((item, index) => (
                  <div key={index} className="flex items-center text-gray-700">
                    <HiCheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {packageData.excluded && packageData.excluded.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Not Included</h3>
              <div className="space-y-2">
                {packageData.excluded.map((item, index) => (
                  <div key={index} className="flex items-center text-gray-700">
                    <HiXCircle className="h-4 w-4 text-red-500 mr-2 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Itinerary */}
        {packageData.itinerary && packageData.itinerary.length > 0 && (
          <div className="mb-6">
            <button
              onClick={() => toggleSection('itinerary')}
              className="flex items-center justify-between w-full text-left mb-4"
            >
              <h3 className="text-lg font-semibold text-gray-900">Detailed Itinerary</h3>
              {expandedSections.itinerary ? (
                <HiChevronUp className="h-5 w-5 text-gray-500" />
              ) : (
                <HiChevronDown className="h-5 w-5 text-gray-500" />
              )}
            </button>
            
            {expandedSections.itinerary && (
              <div className="space-y-4">
                {packageData.itinerary.map((day, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium mr-3">
                          Day {day.day}
                        </span>
                        <h4 className="text-lg font-medium text-gray-900">{day.title}</h4>
                      </div>
                      {day.timings && (day.timings.start || day.timings.end) && (
                        <div className="flex items-center text-sm text-gray-600">
                          <HiClock className="h-4 w-4 mr-1" />
                          {day.timings.start && day.timings.end 
                            ? `${day.timings.start} - ${day.timings.end}`
                            : day.timings.start || day.timings.end
                          }
                        </div>
                      )}
                    </div>

                    {day.description && (
                      <p className="text-gray-700 mb-3">{day.description}</p>
                    )}

                    {day.location && day.location.name && (
                      <div className="flex items-center text-sm text-gray-600 mb-3">
                        <HiLocationMarker className="h-4 w-4 mr-1" />
                        <span>{day.location.name}</span>
                      </div>
                    )}

                    {day.activities && day.activities.length > 0 && (
                      <div className="mb-3">
                        <h5 className="font-medium text-gray-900 mb-2">Activities:</h5>
                        <ul className="list-disc list-inside space-y-1">
                          {day.activities.map((activity, actIndex) => (
                            <li key={actIndex} className="text-sm text-gray-700">{activity}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {day.highlights && day.highlights.length > 0 && (
                      <div className="mb-3">
                        <h5 className="font-medium text-gray-900 mb-2">Day Highlights:</h5>
                        <div className="flex flex-wrap gap-2">
                          {day.highlights.map((highlight, hlIndex) => (
                            <span key={hlIndex} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Meals */}
                    {(day.meals?.breakfast || day.meals?.lunch || day.meals?.dinner) && (
                      <div className="mb-3">
                        <h5 className="font-medium text-gray-900 mb-2">Meals:</h5>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                          {day.meals.breakfast && (
                            <div className="text-gray-700">
                              <span className="font-medium">Breakfast:</span> {day.meals.breakfast}
                            </div>
                          )}
                          {day.meals.lunch && (
                            <div className="text-gray-700">
                              <span className="font-medium">Lunch:</span> {day.meals.lunch}
                            </div>
                          )}
                          {day.meals.dinner && (
                            <div className="text-gray-700">
                              <span className="font-medium">Dinner:</span> {day.meals.dinner}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Accommodation */}
                    {day.accommodation && day.accommodation.name && (
                      <div className="mb-3 p-3 bg-gray-50 rounded-lg">
                        <h5 className="font-medium text-gray-900 mb-2">Accommodation:</h5>
                        <div className="text-sm text-gray-700">
                          <div className="font-medium">{day.accommodation.name}</div>
                          {day.accommodation.type && (
                            <div className="text-gray-600 capitalize">{day.accommodation.type}</div>
                          )}
                          {day.accommodation.rating && (
                            <div className="flex items-center">
                              <HiStar className="h-4 w-4 text-yellow-500 mr-1" />
                              <span>{day.accommodation.rating}/5</span>
                            </div>
                          )}
                          {day.accommodation.description && (
                            <div className="mt-1 text-gray-600">{day.accommodation.description}</div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Transportation */}
                    {day.transportation && (day.transportation.type || day.transportation.description) && (
                      <div className="mb-3 p-3 bg-gray-50 rounded-lg">
                        <h5 className="font-medium text-gray-900 mb-2">Transportation:</h5>
                        <div className="text-sm text-gray-700">
                          {day.transportation.type && (
                            <div className="font-medium capitalize">{day.transportation.type}</div>
                          )}
                          {day.transportation.duration && (
                            <div className="text-gray-600">Duration: {day.transportation.duration}</div>
                          )}
                          {day.transportation.description && (
                            <div className="mt-1">{day.transportation.description}</div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Cost */}
                    {day.cost && day.cost > 0 && (
                      <div className="flex items-center text-sm text-gray-700">
                        <HiCurrencyDollar className="h-4 w-4 mr-1" />
                        <span>Additional cost: {formatPrice(day.cost)}</span>
                      </div>
                    )}

                    {/* Day Images */}
                    {day.images && day.images.length > 0 && (
                      <div className="mt-3">
                        <h5 className="font-medium text-gray-900 mb-2">Day Images:</h5>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                          {day.images.map((image, imgIndex) => (
                            <div key={imgIndex} className="relative">
                              <img
                                src={image.url}
                                alt={`Day ${day.day} - ${imgIndex + 1}`}
                                className="w-full h-20 object-cover rounded"
                              />
                              {image.caption && (
                                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-1 rounded-b">
                                  {image.caption}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Trip Plan Details */}
        {packageData.tripPlan && (
          <div className="mb-6">
            <button
              onClick={() => toggleSection('tripPlan')}
              className="flex items-center justify-between w-full text-left mb-4"
            >
              <h3 className="text-lg font-semibold text-gray-900">Trip Plan Details</h3>
              {expandedSections.tripPlan ? (
                <HiChevronUp className="h-5 w-5 text-gray-500" />
              ) : (
                <HiChevronDown className="h-5 w-5 text-gray-500" />
              )}
            </button>

            {expandedSections.tripPlan && (
              <div className="space-y-4">
                {packageData.tripPlan.overview && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Overview</h4>
                    <p className="text-gray-700">{packageData.tripPlan.overview}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {packageData.tripPlan.weather && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Weather</h4>
                      <p className="text-gray-700 text-sm">{packageData.tripPlan.weather}</p>
                    </div>
                  )}

                  {packageData.tripPlan.bestTimeToVisit && packageData.tripPlan.bestTimeToVisit.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Best Time to Visit</h4>
                      <div className="flex flex-wrap gap-2">
                        {packageData.tripPlan.bestTimeToVisit.map((time, index) => (
                          <span key={index} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                            {time}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Difficulty</h4>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(packageData.tripPlan.difficulty)}`}>
                      {packageData.tripPlan.difficulty}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Fitness Level</h4>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getFitnessLevelColor(packageData.tripPlan.fitnessLevel)}`}>
                      {packageData.tripPlan.fitnessLevel}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Age Range</h4>
                    <span className="text-sm text-gray-700">
                      {packageData.tripPlan.ageRestriction?.min || 0} - {packageData.tripPlan.ageRestriction?.max || 100} years
                    </span>
                  </div>
                </div>

                {packageData.tripPlan.specialRequirements && packageData.tripPlan.specialRequirements.length > 0 && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Special Requirements</h4>
                    <ul className="list-disc list-inside space-y-1">
                      {packageData.tripPlan.specialRequirements.map((req, index) => (
                        <li key={index} className="text-sm text-gray-700">{req}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Images Gallery */}
        {packageData.images && packageData.images.length > 0 && (
          <div className="mb-6">
            <button
              onClick={() => toggleSection('images')}
              className="flex items-center justify-between w-full text-left mb-4"
            >
              <h3 className="text-lg font-semibold text-gray-900">Image Gallery</h3>
              {expandedSections.images ? (
                <HiChevronUp className="h-5 w-5 text-gray-500" />
              ) : (
                <HiChevronDown className="h-5 w-5 text-gray-500" />
              )}
            </button>

            {expandedSections.images && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {packageData.images.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={image.url}
                      alt={`${packageData.name} - ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    {image.caption && (
                      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-2 rounded-b-lg opacity-0 group-hover:opacity-100 transition-opacity">
                        {image.caption}
                      </div>
                    )}
                    {image.isPrimary && (
                      <div className="absolute top-2 right-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded">
                        Primary
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Additional Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {packageData.cancellationPolicy && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Cancellation Policy</h3>
              <p className="text-gray-700 text-sm">{packageData.cancellationPolicy}</p>
            </div>
          )}

          {packageData.terms && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Terms & Conditions</h3>
              <p className="text-gray-700 text-sm">{packageData.terms}</p>
            </div>
          )}
        </div>

        {/* Tags */}
        {packageData.tags && packageData.tags.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {packageData.tags.map((tag, index) => (
                <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PackageDetailView;

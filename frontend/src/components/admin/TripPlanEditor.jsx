import React, { useState, useEffect } from 'react';
import { HiPlus, HiTrash, HiChevronDown, HiChevronUp, HiMapPin, HiClock, HiCurrencyDollar, HiPhotograph } from 'react-icons/hi';

const TripPlanEditor = ({ itinerary = [], onItineraryChange, packageImages = [] }) => {
  const [expandedDays, setExpandedDays] = useState(new Set());
  const [editingDay, setEditingDay] = useState(null);

  useEffect(() => {
    if (itinerary.length > 0) {
      setExpandedDays(new Set([0])); // Expand first day by default
    }
  }, [itinerary]);

  const addDay = () => {
    const newDay = {
      day: itinerary.length + 1,
      title: '',
      description: '',
      activities: [''],
      meals: {
        breakfast: '',
        lunch: '',
        dinner: ''
      },
      accommodation: {
        name: '',
        type: '',
        rating: 0,
        description: ''
      },
      transportation: {
        type: '',
        description: '',
        duration: ''
      },
      highlights: [''],
      timings: {
        start: '',
        end: ''
      },
      location: {
        name: '',
        coordinates: {
          lat: 0,
          lng: 0
        }
      },
      cost: 0,
      images: []
    };
    onItineraryChange([...itinerary, newDay]);
    setExpandedDays(new Set([...expandedDays, itinerary.length]));
  };

  const updateDay = (dayIndex, field, value) => {
    const updatedItinerary = [...itinerary];
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      updatedItinerary[dayIndex] = {
        ...updatedItinerary[dayIndex],
        [parent]: {
          ...updatedItinerary[dayIndex][parent],
          [child]: value
        }
      };
    } else {
      updatedItinerary[dayIndex] = {
        ...updatedItinerary[dayIndex],
        [field]: value
      };
    }
    onItineraryChange(updatedItinerary);
  };

  const updateArrayField = (dayIndex, field, arrayIndex, value) => {
    const updatedItinerary = [...itinerary];
    updatedItinerary[dayIndex][field][arrayIndex] = value;
    onItineraryChange(updatedItinerary);
  };

  const addArrayItem = (dayIndex, field) => {
    const updatedItinerary = [...itinerary];
    updatedItinerary[dayIndex][field].push('');
    onItineraryChange(updatedItinerary);
  };

  const removeArrayItem = (dayIndex, field, arrayIndex) => {
    const updatedItinerary = [...itinerary];
    updatedItinerary[dayIndex][field] = updatedItinerary[dayIndex][field].filter((_, i) => i !== arrayIndex);
    onItineraryChange(updatedItinerary);
  };

  const removeDay = (dayIndex) => {
    const updatedItinerary = itinerary.filter((_, i) => i !== dayIndex);
    // Renumber days
    updatedItinerary.forEach((day, index) => {
      day.day = index + 1;
    });
    onItineraryChange(updatedItinerary);
    
    // Update expanded days
    const newExpandedDays = new Set();
    updatedItinerary.forEach((_, index) => {
      if (expandedDays.has(index + 1)) {
        newExpandedDays.add(index);
      }
    });
    setExpandedDays(newExpandedDays);
  };

  const toggleDayExpansion = (dayIndex) => {
    const newExpandedDays = new Set(expandedDays);
    if (newExpandedDays.has(dayIndex)) {
      newExpandedDays.delete(dayIndex);
    } else {
      newExpandedDays.add(dayIndex);
    }
    setExpandedDays(newExpandedDays);
  };

  const addImageToDay = (dayIndex, imageUrl) => {
    const updatedItinerary = [...itinerary];
    updatedItinerary[dayIndex].images.push({
      url: imageUrl,
      caption: ''
    });
    onItineraryChange(updatedItinerary);
  };

  const removeImageFromDay = (dayIndex, imageIndex) => {
    const updatedItinerary = [...itinerary];
    updatedItinerary[dayIndex].images = updatedItinerary[dayIndex].images.filter((_, i) => i !== imageIndex);
    onItineraryChange(updatedItinerary);
  };

  const updateImageCaption = (dayIndex, imageIndex, caption) => {
    const updatedItinerary = [...itinerary];
    updatedItinerary[dayIndex].images[imageIndex].caption = caption;
    onItineraryChange(updatedItinerary);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">Trip Itinerary</h3>
        <button
          type="button"
          onClick={addDay}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
        >
          <HiPlus className="mr-2" />
          Add Day
        </button>
      </div>

      {itinerary.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <p>No itinerary added yet. Click "Add Day" to start creating your trip plan.</p>
        </div>
      )}

      {itinerary.map((day, dayIndex) => (
        <div key={dayIndex} className="border border-gray-200 rounded-lg overflow-hidden">
          {/* Day Header */}
          <div className="bg-gray-50 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                Day {day.day}
              </span>
              <input
                type="text"
                value={day.title}
                onChange={(e) => updateDay(dayIndex, 'title', e.target.value)}
                placeholder="Day title (e.g., Arrival in Paris)"
                className="text-lg font-medium bg-transparent border-none focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1"
              />
            </div>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => toggleDayExpansion(dayIndex)}
                className="text-gray-500 hover:text-gray-700"
              >
                {expandedDays.has(dayIndex) ? <HiChevronUp className="h-5 w-5" /> : <HiChevronDown className="h-5 w-5" />}
              </button>
              <button
                type="button"
                onClick={() => removeDay(dayIndex)}
                className="text-red-600 hover:text-red-800"
              >
                <HiTrash className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Day Content */}
          {expandedDays.has(dayIndex) && (
            <div className="p-4 space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={day.description}
                    onChange={(e) => updateDay(dayIndex, 'description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Describe what happens on this day..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    value={day.location.name}
                    onChange={(e) => updateDay(dayIndex, 'location.name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Location name"
                  />
                </div>
              </div>

              {/* Timings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Time
                  </label>
                  <input
                    type="time"
                    value={day.timings.start}
                    onChange={(e) => updateDay(dayIndex, 'timings.start', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Time
                  </label>
                  <input
                    type="time"
                    value={day.timings.end}
                    onChange={(e) => updateDay(dayIndex, 'timings.end', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Activities */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Activities
                </label>
                {day.activities.map((activity, activityIndex) => (
                  <div key={activityIndex} className="flex items-center space-x-2 mb-2">
                    <input
                      type="text"
                      value={activity}
                      onChange={(e) => updateArrayField(dayIndex, 'activities', activityIndex, e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter activity"
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem(dayIndex, 'activities', activityIndex)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <HiTrash className="h-4 w-4" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addArrayItem(dayIndex, 'activities')}
                  className="text-blue-600 hover:text-blue-800 text-sm"
                >
                  + Add Activity
                </button>
              </div>

              {/* Meals */}
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">Meals</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Breakfast
                    </label>
                    <input
                      type="text"
                      value={day.meals.breakfast}
                      onChange={(e) => updateDay(dayIndex, 'meals.breakfast', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Breakfast details"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Lunch
                    </label>
                    <input
                      type="text"
                      value={day.meals.lunch}
                      onChange={(e) => updateDay(dayIndex, 'meals.lunch', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Lunch details"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Dinner
                    </label>
                    <input
                      type="text"
                      value={day.meals.dinner}
                      onChange={(e) => updateDay(dayIndex, 'meals.dinner', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Dinner details"
                    />
                  </div>
                </div>
              </div>

              {/* Accommodation */}
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">Accommodation</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hotel/Accommodation Name
                    </label>
                    <input
                      type="text"
                      value={day.accommodation.name}
                      onChange={(e) => updateDay(dayIndex, 'accommodation.name', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Hotel name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type
                    </label>
                    <select
                      value={day.accommodation.type}
                      onChange={(e) => updateDay(dayIndex, 'accommodation.type', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select type</option>
                      <option value="hotel">Hotel</option>
                      <option value="resort">Resort</option>
                      <option value="hostel">Hostel</option>
                      <option value="apartment">Apartment</option>
                      <option value="villa">Villa</option>
                      <option value="camping">Camping</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rating (1-5)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="5"
                      value={day.accommodation.rating}
                      onChange={(e) => updateDay(dayIndex, 'accommodation.rating', parseInt(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={day.accommodation.description}
                      onChange={(e) => updateDay(dayIndex, 'accommodation.description', e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Accommodation description"
                    />
                  </div>
                </div>
              </div>

              {/* Transportation */}
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">Transportation</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type
                    </label>
                    <select
                      value={day.transportation.type}
                      onChange={(e) => updateDay(dayIndex, 'transportation.type', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select type</option>
                      <option value="flight">Flight</option>
                      <option value="train">Train</option>
                      <option value="bus">Bus</option>
                      <option value="car">Car</option>
                      <option value="boat">Boat</option>
                      <option value="walking">Walking</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Duration
                    </label>
                    <input
                      type="text"
                      value={day.transportation.duration}
                      onChange={(e) => updateDay(dayIndex, 'transportation.duration', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., 2 hours"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cost (₹)
                    </label>
                    <input
                      type="number"
                      value={day.cost}
                      onChange={(e) => updateDay(dayIndex, 'cost', parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="0"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={day.transportation.description}
                    onChange={(e) => updateDay(dayIndex, 'transportation.description', e.target.value)}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Transportation details"
                  />
                </div>
              </div>

              {/* Highlights */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Day Highlights
                </label>
                {day.highlights.map((highlight, highlightIndex) => (
                  <div key={highlightIndex} className="flex items-center space-x-2 mb-2">
                    <input
                      type="text"
                      value={highlight}
                      onChange={(e) => updateArrayField(dayIndex, 'highlights', highlightIndex, e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter highlight"
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem(dayIndex, 'highlights', highlightIndex)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <HiTrash className="h-4 w-4" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addArrayItem(dayIndex, 'highlights')}
                  className="text-blue-600 hover:text-blue-800 text-sm"
                >
                  + Add Highlight
                </button>
              </div>

              {/* Day Images */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Day Images
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {day.images.map((image, imageIndex) => (
                    <div key={imageIndex} className="relative">
                      <img
                        src={image.url}
                        alt={`Day ${day.day} - ${imageIndex + 1}`}
                        className="w-full h-24 object-cover rounded-lg"
                      />
                      <input
                        type="text"
                        value={image.caption}
                        onChange={(e) => updateImageCaption(dayIndex, imageIndex, e.target.value)}
                        className="w-full mt-1 px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="Image caption"
                      />
                      <button
                        type="button"
                        onClick={() => removeImageFromDay(dayIndex, imageIndex)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                      >
                        <HiTrash className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
                
                {/* Add images from package images */}
                {packageImages.length > 0 && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Add from Package Images
                    </label>
                    <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
                      {packageImages.map((image, imageIndex) => (
                        <button
                          key={imageIndex}
                          type="button"
                          onClick={() => addImageToDay(dayIndex, image.url)}
                          className="relative group"
                        >
                          <img
                            src={image.url}
                            alt={`Package image ${imageIndex + 1}`}
                            className="w-full h-16 object-cover rounded border-2 border-transparent group-hover:border-blue-500"
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 rounded flex items-center justify-center">
                            <HiPlus className="h-4 w-4 text-white opacity-0 group-hover:opacity-100" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default TripPlanEditor;









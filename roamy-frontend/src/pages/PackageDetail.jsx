import React from 'react';
import { motion } from 'framer-motion';
import { HiStar, HiLocationMarker, HiCalendar, HiUsers, HiHeart } from 'react-icons/hi';
import { Helmet } from 'react-helmet-async';

const PackageDetail = () => {
  return (
    <>
      <Helmet>
        <title>Package Details - Roamy</title>
        <meta name="description" content="Detailed information about this travel package" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=500&fit=crop"
                alt="Package"
                className="w-full h-96 object-cover"
              />
              <div className="absolute top-4 right-4 bg-primary-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                Adventure
              </div>
            </div>

            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                    Himalayan Adventure Trek
                  </h1>
                  <div className="flex items-center space-x-6 text-gray-600 dark:text-gray-400">
                    <div className="flex items-center">
                      <HiLocationMarker className="h-5 w-5 mr-2 text-primary-600" />
                      Himalayas, India
                    </div>
                    <div className="flex items-center">
                      <HiCalendar className="h-5 w-5 mr-2 text-primary-600" />
                      7 days
                    </div>
                    <div className="flex items-center">
                      <HiUsers className="h-5 w-5 mr-2 text-primary-600" />
                      Max 12 people
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary-600 mb-2">
                    ₹25,000
                  </div>
                  <div className="flex items-center justify-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <HiStar
                        key={i}
                        className={`h-5 w-5 ${i < 4 ? 'text-yellow-400' : 'text-gray-300'}`}
                      />
                    ))}
                    <span className="ml-2 text-gray-600 dark:text-gray-400">(4.8)</span>
                  </div>
                  <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg transition-colors">
                    Book Now
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Overview</h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                    Experience the majestic Himalayas with this thrilling trek adventure. This 7-day journey will take you through some of the most breathtaking landscapes in the world, with experienced guides ensuring your safety and comfort throughout the journey.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Highlights</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 mb-6 space-y-2">
                    <li>Spectacular mountain views and pristine landscapes</li>
                    <li>Professional mountain guides and safety equipment</li>
                    <li>Comfortable accommodation in mountain lodges</li>
                    <li>Traditional local cuisine and cultural experiences</li>
                    <li>Small group size for personalized attention</li>
                  </ul>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Itinerary</h3>
                  <div className="space-y-4">
                    {[
                      { day: 'Day 1', title: 'Arrival & Acclimatization', desc: 'Arrive at base camp and acclimatize to the altitude' },
                      { day: 'Day 2', title: 'Trek Begins', desc: 'Start the trek with a moderate hike to first camp' },
                      { day: 'Day 3-6', title: 'Mountain Trekking', desc: 'Daily treks through various mountain passes and valleys' },
                      { day: 'Day 7', title: 'Return Journey', desc: 'Descend and return to base camp' }
                    ].map((item, index) => (
                      <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold min-w-fit">
                          {item.day}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h4>
                          <p className="text-gray-600 dark:text-gray-400 text-sm">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-1">
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 sticky top-8">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Quick Info</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Duration:</span>
                        <span className="font-semibold">7 days</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Group Size:</span>
                        <span className="font-semibold">Max 12 people</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Difficulty:</span>
                        <span className="font-semibold text-orange-600">Moderate</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Best Time:</span>
                        <span className="font-semibold">March-June</span>
                      </div>
                    </div>

                    <div className="mt-6 space-y-3">
                      <button className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                        Book This Package
                      </button>
                      <button className="w-full border border-primary-600 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center">
                        <HiHeart className="h-5 w-5 mr-2" />
                        Add to Wishlist
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default PackageDetail;









import React from 'react';
import { motion } from 'framer-motion';
import { HiGlobe, HiHeart, HiShieldCheck, HiClock, HiUserGroup, HiStar } from 'react-icons/hi';
import { Helmet } from 'react-helmet-async';

const Services = () => {
  const services = [
    {
      icon: HiGlobe,
      title: 'Global Destinations',
      description: 'Explore hundreds of destinations across the world with our curated travel packages.'
    },
    {
      icon: HiHeart,
      title: 'Personalized Experience',
      description: 'Get customized travel plans tailored to your preferences and travel style.'
    },
    {
      icon: HiShieldCheck,
      title: 'Safe Travel',
      description: 'Your safety is our priority with comprehensive travel insurance and 24/7 support.'
    },
    {
      icon: HiClock,
      title: '24/7 Support',
      description: 'Round-the-clock customer support to assist you throughout your journey.'
    },
    {
      icon: HiUserGroup,
      title: 'Expert Guides',
      description: 'Experienced local guides who know the destinations inside and out.'
    },
    {
      icon: HiStar,
      title: 'Premium Quality',
      description: 'Handpicked accommodations and experiences for the best travel memories.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Our Services - Roamy</title>
        <meta name="description" content="Discover the comprehensive travel services we offer" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20"
        >
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Services</h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
              We provide comprehensive travel solutions to make your journey unforgettable
            </p>
          </div>
        </motion.div>

        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center"
              >
                <div className="bg-primary-100 dark:bg-primary-900/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <service.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;















import React from 'react';
import { motion } from 'framer-motion';
import { 
  HiGlobeAlt, 
  HiUserGroup, 
  HiShieldCheck, 
  HiClock, 
  HiHeart, 
  HiStar 
} from 'react-icons/hi';

const Services = () => {
  const services = [
    {
      icon: HiGlobeAlt,
      title: 'Global Destinations',
      description: 'Explore 500+ destinations across 50+ countries with our curated travel experiences.',
      color: 'text-blue-500'
    },
    {
      icon: HiUserGroup,
      title: 'Expert Guides',
      description: 'Travel with certified local guides who know the best spots and hidden gems.',
      color: 'text-green-500'
    },
    {
      icon: HiShieldCheck,
      title: 'Safe Travel',
      description: 'Your safety is our priority with comprehensive travel insurance and 24/7 support.',
      color: 'text-purple-500'
    },
    {
      icon: HiClock,
      title: 'Flexible Booking',
      description: 'Book now, pay later with flexible payment options and easy cancellation.',
      color: 'text-orange-500'
    },
    {
      icon: HiHeart,
      title: 'Personalized Experience',
      description: 'Customize your journey with personalized itineraries and special requests.',
      color: 'text-red-500'
    },
    {
      icon: HiStar,
      title: 'Premium Quality',
      description: 'Handpicked accommodations and experiences ensuring the highest quality standards.',
      color: 'text-yellow-500'
    }
  ];

  return (
    <section className="section-padding bg-white dark:bg-gray-800">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Why Choose Roamy?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            We're committed to making your travel dreams come true with exceptional service, 
            unbeatable prices, and unforgettable experiences.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="card p-8 text-center group"
            >
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 mb-6 group-hover:bg-primary-100 dark:group-hover:bg-primary-900 transition-colors duration-300`}
              >
                <service.icon className={`h-8 w-8 ${service.color}`} />
              </motion.div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-primary-600 transition-colors duration-200">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 bg-gradient-to-r from-primary-600 to-accent-500 rounded-2xl p-8 md:p-12 text-white"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">500+</div>
              <div className="text-primary-100">Destinations</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">10K+</div>
              <div className="text-primary-100">Happy Travelers</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">4.9/5</div>
              <div className="text-primary-100">Customer Rating</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">24/7</div>
              <div className="text-primary-100">Support</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;















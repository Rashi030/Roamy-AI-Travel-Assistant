import React from 'react';
import { motion } from 'framer-motion';
import { HiGlobeAlt, HiUsers, HiStar, HiHeart } from 'react-icons/hi';

const Stats = () => {
  const stats = [
    {
      icon: HiGlobeAlt,
      number: '500+',
      label: 'Destinations',
      color: 'text-blue-500'
    },
    {
      icon: HiUsers,
      number: '10K+',
      label: 'Happy Travelers',
      color: 'text-green-500'
    },
    {
      icon: HiStar,
      number: '4.9/5',
      label: 'Customer Rating',
      color: 'text-yellow-500'
    },
    {
      icon: HiHeart,
      number: '98%',
      label: 'Satisfaction Rate',
      color: 'text-red-500'
    }
  ];

  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-900">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-white dark:bg-gray-800 mb-4 ${stat.color} bg-opacity-10`}>
                <stat.icon className="h-8 w-8" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 dark:text-gray-400">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;















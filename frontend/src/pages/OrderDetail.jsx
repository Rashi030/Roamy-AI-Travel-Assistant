import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';

const OrderDetail = () => {
  return (
    <>
      <Helmet>
        <title>Order Details - Roamy</title>
        <meta name="description" content="View order details" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8"
          >
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Order Details</h1>
            <p className="text-gray-600 dark:text-gray-400">Order details functionality coming soon...</p>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default OrderDetail;















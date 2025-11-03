import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
  HiCamera,
  HiChartBar,
  HiPuzzle,
  HiGift
} from 'react-icons/hi';
import TravelPuzzleGame from '../games/TravelPuzzleGame';
import DestinationQuiz from '../games/DestinationQuiz';
import ExpenseTrackerInline from '../expense/ExpenseTrackerInline';
import PhotoGallery from './PhotoGallery';
import GamesSection from './GamesSection';
import RewardsSection from './RewardsSection';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';

const TravelAssistant = () => {
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('expenses');
  const [isGameOpen, setIsGameOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  const tabs = [
    { id: 'expenses', label: 'Expense Tracker', icon: HiChartBar },
    { id: 'photos', label: 'Photo Gallery', icon: HiCamera },
    { id: 'games', label: 'Games', icon: HiPuzzle },
    { id: 'rewards', label: 'Rewards', icon: HiGift }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'expenses':
        return <ExpenseTrackerInline />;

      case 'photos':
        return <PhotoGallery />;

      case 'games':
        return <GamesSection />;

      case 'rewards':
        return <RewardsSection />;

      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>Games & More - Roamy</title>
        <meta name="description" content="Track expenses, play games, and earn rewards with Roamy's Games & More features" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Games & More
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Manage your travel expenses, play games, and earn rewards
            </p>
          </div>

          {/* Tabs */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg mb-8">
            <div className="border-b border-gray-200 dark:border-gray-700">
              <nav className="flex space-x-8 px-6">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                        activeTab === tab.id
                          ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                      }`}
                    >
                      <Icon className="w-5 h-5 inline mr-2" />
                      {tab.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {renderTabContent()}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <TravelPuzzleGame 
        isOpen={isGameOpen} 
        onClose={() => setIsGameOpen(false)} 
      />
      
      <DestinationQuiz 
        isOpen={isQuizOpen} 
        onClose={() => setIsQuizOpen(false)} 
      />
    </>
  );
};

export default TravelAssistant;
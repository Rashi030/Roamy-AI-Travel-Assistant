import React, { useState, useEffect } from 'react';
import apiService from '../../services/api';

const RecentRewards = ({ limit = 10 }) => {
  const [rewards, setRewards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRewards();
  }, []);

  const fetchRewards = async () => {
    try {
      const response = await apiService.getRewards();
      console.log('Rewards response:', response);
      if (response.success && response.data && Array.isArray(response.data)) {
        // Filter out any test/dummy rewards and only show real ones
        const realRewards = response.data.filter(reward => 
          reward.id && reward.user_id
        );
        setRewards(realRewards.slice(0, limit));
      } else {
        setRewards([]);
      }
    } catch (error) {
      console.error('Error fetching rewards:', error);
      setRewards([]);
    } finally {
      setLoading(false);
    }
  };

  const getRewardTitle = (type) => {
    switch (type) {
      case 'photo_upload':
        return 'Photo Upload';
      case 'review_post':
        return 'Review Posted';
      case 'game_completion':
        return 'Game Completion';
      case 'expense_tracking':
        return 'Expense Tracking';
      default:
        return 'Reward';
    }
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Recent Rewards</h3>
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Recent Rewards</h3>
      
      {rewards.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-center py-4">
          Complete games, post reviews, or upload photos to earn rewards!
        </p>
      ) : (
        <div className="space-y-2">
          {rewards.map((reward, index) => (
            <div
              key={reward.id || index}
              className="flex items-center justify-between py-2"
            >
              <span className="text-sm text-gray-900 dark:text-white">{getRewardTitle(reward.type)}</span>
              <span className="text-green-500 font-medium text-sm">
                +{parseFloat(reward.amount).toFixed(0)} {reward.tokenType || 'TRAVEL'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentRewards;


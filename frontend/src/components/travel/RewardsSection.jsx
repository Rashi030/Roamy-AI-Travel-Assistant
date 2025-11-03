import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiGift, 
  HiStar, 
  HiLightningBolt,
  HiRefresh,
  HiDownload,
  HiShare,
  HiClock,
  HiCheckCircle,
  HiXCircle,
  HiCurrencyDollar,
  HiTrendingUp
} from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import apiService from '../../services/api';

const RewardsSection = () => {
  const [rewards, setRewards] = useState([]);
  const [balance, setBalance] = useState({ TRAVEL: 0, ETH: 0, USD: 0 });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('rewards');

  useEffect(() => {
    fetchRewards();
    fetchBalance();
  }, []);

  const fetchRewards = async () => {
    try {
      setLoading(true);
      const response = await apiService.getRewards();
      if (response.success) {
        setRewards(response.data);
      }
    } catch (error) {
      console.error('Error fetching rewards:', error);
      toast.error('Failed to load rewards');
    } finally {
      setLoading(false);
    }
  };

  const fetchBalance = async () => {
    try {
      const response = await apiService.getTravelPoints();
      if (response.success) {
        setBalance(prev => ({
          ...prev,
          TRAVEL: response.points || 0
        }));
      }
    } catch (error) {
      console.error('Error fetching balance:', error);
    }
  };

  const getRewardIcon = (type) => {
    switch (type) {
      case 'photo_upload':
        return '📸';
      case 'review_post':
        return '📝';
      case 'game_completion':
        return '🎮';
      case 'expense_tracking':
        return '💰';
      case 'tip_share':
        return '💡';
      case 'engagement':
        return '❤️';
      default:
        return '🎁';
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
      case 'tip_share':
        return 'Tip Shared';
      case 'engagement':
        return 'Engagement';
      default:
        return 'Reward';
    }
  };

  const getRewardColor = (type) => {
    switch (type) {
      case 'photo_upload':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900';
      case 'review_post':
        return 'text-green-600 bg-green-100 dark:bg-green-900';
      case 'game_completion':
        return 'text-purple-600 bg-purple-100 dark:bg-purple-900';
      case 'expense_tracking':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900';
      case 'tip_share':
        return 'text-orange-600 bg-orange-100 dark:bg-orange-900';
      case 'engagement':
        return 'text-pink-600 bg-pink-100 dark:bg-pink-900';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <HiCheckCircle className="w-4 h-4 text-green-500" />;
      case 'pending':
        return <HiClock className="w-4 h-4 text-yellow-500" />;
      case 'cancelled':
        return <HiXCircle className="w-4 h-4 text-red-500" />;
      default:
        return <HiClock className="w-4 h-4 text-gray-500" />;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const tabs = [
    { id: 'rewards', label: 'Recent Rewards', icon: HiGift },
    { id: 'balance', label: 'Balance', icon: HiCurrencyDollar },
    { id: 'achievements', label: 'Achievements', icon: HiStar }
  ];

  const achievements = [
    {
      id: 1,
      title: 'First Photo',
      description: 'Upload your first travel photo',
      icon: '📸',
      unlocked: rewards.some(r => r.type === 'photo_upload'),
      points: 10
    },
    {
      id: 2,
      title: 'Game Master',
      description: 'Complete 10 games',
      icon: '🎮',
      unlocked: rewards.filter(r => r.type === 'game_completion').length >= 10,
      points: 50
    },
    {
      id: 3,
      title: 'Reviewer',
      description: 'Write 5 reviews',
      icon: '📝',
      unlocked: rewards.filter(r => r.type === 'review_post').length >= 5,
      points: 30
    },
    {
      id: 4,
      title: 'Expense Tracker',
      description: 'Track 20 expenses',
      icon: '💰',
      unlocked: rewards.filter(r => r.type === 'expense_tracking').length >= 20,
      points: 40
    },
    {
      id: 5,
      title: 'Social Butterfly',
      description: 'Get 50 engagement rewards',
      icon: '❤️',
      unlocked: rewards.filter(r => r.type === 'engagement').length >= 50,
      points: 100
    }
  ];

  const totalEarned = rewards.reduce((sum, reward) => sum + parseFloat(reward.amount || 0), 0);
  const totalApproved = rewards.filter(r => r.status === 'approved').length;
  const totalPending = rewards.filter(r => r.status === 'pending').length;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Rewards & Achievements
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Track your progress and unlock amazing rewards
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold">{balance.TRAVEL}</div>
              <div className="text-blue-100">TRAVEL Tokens</div>
            </div>
            <HiGift className="w-8 h-8 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold">{(parseFloat(totalEarned) || 0).toFixed(0)}</div>
              <div className="text-green-100">Total Earned</div>
            </div>
            <HiTrendingUp className="w-8 h-8 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold">{totalApproved}</div>
              <div className="text-purple-100">Approved</div>
            </div>
            <HiCheckCircle className="w-8 h-8 text-purple-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-600 to-orange-700 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold">{totalPending}</div>
              <div className="text-orange-100">Pending</div>
            </div>
            <HiClock className="w-8 h-8 text-orange-200" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 flex items-center ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'rewards' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Recent Rewards
                    </h4>
                    <button
                      onClick={fetchRewards}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                    >
                      <HiRefresh className="w-5 h-5" />
                    </button>
                  </div>

                  {rewards.length === 0 ? (
                    <div className="text-center py-12">
                      <HiGift className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        No rewards yet
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400">
                        Start playing games, uploading photos, or tracking expenses to earn rewards!
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {rewards.slice(0, 10).map((reward) => (
                        <div
                          key={reward.id}
                          className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                        >
                          <div className="flex items-center">
                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${getRewardColor(reward.type)}`}>
                              <span className="text-2xl">{getRewardIcon(reward.type)}</span>
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">
                                {getRewardTitle(reward.type)}
                              </div>
                              <div className="text-sm text-gray-600 dark:text-gray-400">
                                {reward.description}
                              </div>
                              <div className="text-xs text-gray-500 dark:text-gray-500">
                                {formatDate(reward.createdAt)}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <div className="text-right">
                              <div className="text-green-600 font-semibold">
                                +{parseFloat(reward.amount).toFixed(0)} {reward.tokenType || 'TRAVEL'}
                              </div>
                              <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                                {getStatusIcon(reward.status)}
                                <span className="ml-1 capitalize">{reward.status}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'balance' && (
                <div className="space-y-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Your Balance
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-3xl font-bold">{balance.TRAVEL}</div>
                          <div className="text-blue-100">TRAVEL Tokens</div>
                        </div>
                        <HiGift className="w-8 h-8 text-blue-200" />
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-gray-600 to-gray-700 rounded-lg p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-3xl font-bold">{balance.ETH}</div>
                          <div className="text-gray-100">ETH</div>
                        </div>
                        <HiCurrencyDollar className="w-8 h-8 text-gray-200" />
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-3xl font-bold">${balance.USD}</div>
                          <div className="text-green-100">USD Value</div>
                        </div>
                        <HiTrendingUp className="w-8 h-8 text-green-200" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                    <h5 className="font-semibold text-gray-900 dark:text-white mb-4">
                      How to Earn More Tokens
                    </h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                        <span className="text-2xl mr-3">📸</span>
                        <div>
                          <div className="font-medium">Upload Photos</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">+10 TRAVEL per photo</div>
                        </div>
                      </div>
                      <div className="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                        <span className="text-2xl mr-3">🎮</span>
                        <div>
                          <div className="font-medium">Play Games</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">+25 TRAVEL per game</div>
                        </div>
                      </div>
                      <div className="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                        <span className="text-2xl mr-3">📝</span>
                        <div>
                          <div className="font-medium">Write Reviews</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">+15 TRAVEL per review</div>
                        </div>
                      </div>
                      <div className="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                        <span className="text-2xl mr-3">💰</span>
                        <div>
                          <div className="font-medium">Track Expenses</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">+8 TRAVEL per expense</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'achievements' && (
                <div className="space-y-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Achievements
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {achievements.map((achievement) => (
                      <div
                        key={achievement.id}
                        className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                          achievement.unlocked
                            ? 'border-green-500 bg-green-50 dark:bg-green-900'
                            : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className={`text-3xl mr-3 ${achievement.unlocked ? '' : 'grayscale opacity-50'}`}>
                              {achievement.icon}
                            </div>
                            <div>
                              <div className={`font-semibold ${
                                achievement.unlocked 
                                  ? 'text-green-800 dark:text-green-200' 
                                  : 'text-gray-600 dark:text-gray-400'
                              }`}>
                                {achievement.title}
                              </div>
                              <div className={`text-sm ${
                                achievement.unlocked 
                                  ? 'text-green-600 dark:text-green-300' 
                                  : 'text-gray-500 dark:text-gray-500'
                              }`}>
                                {achievement.description}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className={`font-bold ${
                              achievement.unlocked 
                                ? 'text-green-600' 
                                : 'text-gray-400'
                            }`}>
                              {achievement.points} pts
                            </div>
                            {achievement.unlocked && (
                              <HiCheckCircle className="w-5 h-5 text-green-500 mx-auto mt-1" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default RewardsSection;

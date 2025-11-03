import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiPuzzle, 
  HiSparkles, 
  HiGift, 
  HiPlay, 
  HiRefresh,
  HiClock,
  HiStar,
  HiFire,
  HiLightningBolt
} from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import apiService from '../../services/api';
import TravelPuzzleGame from '../games/TravelPuzzleGame';
import DestinationQuiz from '../games/DestinationQuiz';

const GamesSection = () => {
  const [userStats, setUserStats] = useState({
    totalPoints: 0,
    gamesPlayed: 0,
    highScore: 0,
    level: 1
  });
  const [leaderboard, setLeaderboard] = useState([]);
  const [recentGames, setRecentGames] = useState([]);
  const [isGameOpen, setIsGameOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [selectedGame, setSelectedGame] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserStats();
    fetchLeaderboard();
    fetchRecentGames();
  }, []);

  const fetchUserStats = async () => {
    try {
      const response = await apiService.getTravelPoints();
      if (response.success) {
        setUserStats(prev => ({
          ...prev,
          totalPoints: response.points || 0
        }));
      }
    } catch (error) {
      console.error('Error fetching user stats:', error);
    }
  };

  const fetchLeaderboard = async () => {
    try {
      // Mock leaderboard data - in real app, this would come from API
      const mockLeaderboard = [
        { id: 1, name: 'Travel Master', points: 2500, avatar: '🏆' },
        { id: 2, name: 'Adventure Seeker', points: 2200, avatar: '🗺️' },
        { id: 3, name: 'Wanderlust', points: 1950, avatar: '✈️' },
        { id: 4, name: 'Explorer', points: 1800, avatar: '🧭' },
        { id: 5, name: 'Nomad', points: 1650, avatar: '🎒' }
      ];
      setLeaderboard(mockLeaderboard);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    }
  };

  const fetchRecentGames = async () => {
    try {
      // Mock recent games data
      const mockRecentGames = [
        { id: 1, game: 'Travel Puzzle', score: 850, points: 25, date: '2024-01-15' },
        { id: 2, game: 'Destination Quiz', score: 720, points: 20, date: '2024-01-14' },
        { id: 3, game: 'Travel Puzzle', score: 680, points: 18, date: '2024-01-13' }
      ];
      setRecentGames(mockRecentGames);
    } catch (error) {
      console.error('Error fetching recent games:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGameComplete = async (gameType, score, points) => {
    try {
      const response = await apiService.addTravelPoints(points, gameType);
      if (response.success) {
        toast.success(`Earned ${points} TRAVEL points!`);
        fetchUserStats();
        fetchRecentGames();
      }
    } catch (error) {
      console.error('Error adding points:', error);
      toast.error('Failed to add points');
    }
  };

  const games = [
    {
      id: 'puzzle',
      name: 'Travel Puzzle',
      description: 'Solve puzzles with famous landmarks and earn points!',
      icon: HiPuzzle,
      color: 'blue',
      difficulty: 'Medium',
      points: 25,
      timeLimit: '5 min',
      features: ['Landmark Recognition', 'Spatial Reasoning', 'Memory Challenge']
    },
    {
      id: 'quiz',
      name: 'Destination Quiz',
      description: 'Test your knowledge about world destinations!',
      icon: HiSparkles,
      color: 'purple',
      difficulty: 'Easy',
      points: 20,
      timeLimit: '3 min',
      features: ['Geography Knowledge', 'Cultural Facts', 'Quick Thinking']
    },
    {
      id: 'memory',
      name: 'Memory Match',
      description: 'Match famous landmarks and locations!',
      icon: HiLightningBolt,
      color: 'green',
      difficulty: 'Hard',
      points: 30,
      timeLimit: '4 min',
      features: ['Memory Training', 'Visual Recognition', 'Speed Challenge']
    },
    {
      id: 'trivia',
      name: 'Travel Trivia',
      description: 'Answer questions about travel destinations!',
      icon: HiGift,
      color: 'yellow',
      difficulty: 'Easy',
      points: 15,
      timeLimit: '2 min',
      features: ['General Knowledge', 'Travel Facts', 'Quick Answers']
    }
  ];

  const getLevel = (points) => {
    if (points < 100) return 1;
    if (points < 500) return 2;
    if (points < 1000) return 3;
    if (points < 2000) return 4;
    return 5;
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 1: return 'text-gray-500';
      case 2: return 'text-green-500';
      case 3: return 'text-blue-500';
      case 4: return 'text-purple-500';
      case 5: return 'text-yellow-500';
      default: return 'text-gray-500';
    }
  };

  const getLevelName = (level) => {
    switch (level) {
      case 1: return 'Explorer';
      case 2: return 'Adventurer';
      case 3: return 'Traveler';
      case 4: return 'Wanderer';
      case 5: return 'Master';
      default: return 'Explorer';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Travel Games & Challenges
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Play fun games, test your knowledge, and earn travel points!
        </p>
      </div>

      {/* User Stats */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="text-xl font-semibold">Your Progress</h4>
            <p className="text-blue-100">Keep playing to unlock new levels!</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{userStats.totalPoints}</div>
            <div className="text-sm text-blue-100">Total Points</div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold">{getLevel(userStats.totalPoints)}</div>
            <div className="text-sm text-blue-100">Level</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{userStats.gamesPlayed}</div>
            <div className="text-sm text-blue-100">Games Played</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{userStats.highScore}</div>
            <div className="text-sm text-blue-100">High Score</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold ${getLevelColor(getLevel(userStats.totalPoints))}`}>
              {getLevelName(getLevel(userStats.totalPoints))}
            </div>
            <div className="text-sm text-blue-100">Title</div>
          </div>
        </div>
      </div>

      {/* Games Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {games.map((game) => {
          const Icon = game.icon;
          return (
            <motion.div
              key={game.id}
              whileHover={{ scale: 1.02 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className={`p-3 rounded-lg bg-${game.color}-100 dark:bg-${game.color}-900 mr-4`}>
                    <Icon className={`w-8 h-8 text-${game.color}-600 dark:text-${game.color}-400`} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {game.name}
                    </h4>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                      <span className="flex items-center">
                        <HiStar className="w-4 h-4 mr-1" />
                        {game.difficulty}
                      </span>
                      <span className="flex items-center">
                        <HiClock className="w-4 h-4 mr-1" />
                        {game.timeLimit}
                      </span>
                      <span className="flex items-center">
                        <HiFire className="w-4 h-4 mr-1" />
                        {game.points} pts
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {game.description}
              </p>

              <div className="mb-4">
                <h5 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                  Features:
                </h5>
                <div className="flex flex-wrap gap-2">
                  {game.features.map((feature, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedGame(game);
                  if (game.id === 'puzzle') {
                    setIsGameOpen(true);
                  } else if (game.id === 'quiz') {
                    setIsQuizOpen(true);
                  } else {
                    toast.info(`${game.name} coming soon!`);
                  }
                }}
                className={`w-full py-3 px-4 bg-${game.color}-600 text-white rounded-lg hover:bg-${game.color}-700 transition-colors duration-200 flex items-center justify-center`}
              >
                <HiPlay className="w-5 h-5 mr-2" />
                Play Now
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Leaderboard */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
            Leaderboard
          </h4>
          <button
            onClick={fetchLeaderboard}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <HiRefresh className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {leaderboard.map((player, index) => (
            <div
              key={player.id}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center mr-3">
                  {index < 3 ? (
                    <span className="text-lg">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                    </span>
                  ) : (
                    <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                      {index + 1}
                    </span>
                  )}
                </div>
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {player.name}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {player.points.toLocaleString()} points
                  </div>
                </div>
              </div>
              <div className="text-2xl">{player.avatar}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Games */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
          Recent Games
        </h4>

        {recentGames.length === 0 ? (
          <div className="text-center py-8">
            <HiGift className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">
              No games played yet. Start playing to see your history!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentGames.map((game) => (
              <div
                key={game.id}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3">
                    <HiPuzzle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">
                      {game.game}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Score: {game.score} • {new Date(game.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-green-600 font-semibold">
                    +{game.points} pts
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Game Modals */}
      <TravelPuzzleGame 
        isOpen={isGameOpen} 
        onClose={() => setIsGameOpen(false)}
        onComplete={(score, points) => handleGameComplete('puzzle', score, points)}
      />
      
      <DestinationQuiz 
        isOpen={isQuizOpen} 
        onClose={() => setIsQuizOpen(false)}
        onComplete={(score, points) => handleGameComplete('quiz', score, points)}
      />
    </div>
  );
};

export default GamesSection;

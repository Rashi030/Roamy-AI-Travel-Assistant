import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiRefresh, HiSparkles } from 'react-icons/hi';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

const TravelPuzzleGame = ({ isOpen, onClose }) => {
  const { user, isAuthenticated } = useAuth();
  const [puzzleSize] = useState(3); // 3x3 grid
  const [moves, setMoves] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [selectedTile, setSelectedTile] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [pointsAwarded, setPointsAwarded] = useState(false);

  // Current landmark data
  const landmarks = [
    {
      name: 'Eiffel Tower',
      image: 'https://images.unsplash.com/photo-1549144511-f099e773c147?w=600&h=600&fit=crop',
      fact: 'The Eiffel Tower was built in 1889 for the Paris World\'s Fair. It stands 324 meters tall and was the tallest man-made structure for 41 years!'
    },
    {
      name: 'Taj Mahal',
      image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&h=600&fit=crop',
      fact: 'The Taj Mahal was built in 1632 by Mughal emperor Shah Jahan in memory of his wife. It took 22 years and 20,000 workers to complete!'
    },
    {
      name: 'Great Wall of China',
      image: 'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=600&h=600&fit=crop',
      fact: 'The Great Wall of China is over 21,000 kilometers long! Construction began in the 7th century BC and continued for many centuries.'
    }
  ];

  const [currentLandmark, setCurrentLandmark] = useState(landmarks[0]);
  const [tiles, setTiles] = useState([]);
  const [solvedPuzzle, setSolvedPuzzle] = useState(null);

  // Initialize puzzle
  useEffect(() => {
    if (isOpen) {
      initializePuzzle();
    }
  }, [isOpen, currentLandmark]);

  const initializePuzzle = () => {
    const totalTiles = puzzleSize * puzzleSize;
    const tileNumbers = Array.from({ length: totalTiles }, (_, i) => i);
    setSolvedPuzzle([...tileNumbers]);
    setTiles(shuffleArray([...tileNumbers]));
    setMoves(0);
    setTimer(0);
    setIsComplete(false);
    setGameStarted(false);
    setPointsAwarded(false);
  };

  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const shuffleTiles = () => {
    setTiles(shuffleArray(tiles));
    setMoves(0);
    setGameStarted(true);
  };

  const handleTileClick = (index) => {
    if (!gameStarted) {
      setGameStarted(true);
    }

    if (!selectedTile) {
      setSelectedTile(index);
    } else {
      if (selectedTile !== index) {
        // Swap tiles
        const newTiles = [...tiles];
        [newTiles[selectedTile], newTiles[index]] = [newTiles[index], newTiles[selectedTile]];
        setTiles(newTiles);
        setMoves(moves + 1);
      }
      setSelectedTile(null);
    }
  };

  const handleReset = () => {
    initializePuzzle();
  };

  const awardPoints = async (points) => {
    if (!isAuthenticated || pointsAwarded) {
      return;
    }

    try {
      const response = await axios.post('/api/games/add-points', {
        points: points,
        game_type: 'travel_puzzle'
      });

      if (response.data.success) {
        toast.success(`🎉 You earned ${points} travel points!`);
        setPointsAwarded(true);
      }
    } catch (error) {
      console.error('Error awarding points:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to award points';
      console.error('Full error:', error.response?.data);
      // Don't show error toast if user is not authenticated - just silently fail
      if (isAuthenticated) {
        toast.error(errorMessage);
      }
    }
  };

  const checkWin = () => {
    const isWin = tiles.every((tile, index) => tile === solvedPuzzle[index]);
    if (isWin && !isComplete) {
      setIsComplete(true);
      setGameStarted(false);
      
      // Award 25 travel points when puzzle is completed
      if (isAuthenticated && !pointsAwarded) {
        awardPoints(25);
      }
    }
  };

  useEffect(() => {
    let interval;
    if (gameStarted && !isComplete && isOpen) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameStarted, isComplete, isOpen]);

  useEffect(() => {
    if (moves > 0 || timer > 0) {
      checkWin();
    }
  }, [tiles, moves, timer]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getTileRow = (index) => Math.floor(index / puzzleSize);
  const getTileCol = (index) => index % puzzleSize;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Travel Puzzle 🧩
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {currentLandmark.name}
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
              >
                <HiX className="w-6 h-6 text-gray-600 dark:text-gray-400" />
              </button>
            </div>

            {/* Game Stats */}
            <div className="flex items-center justify-center space-x-8 p-4 bg-gray-50 dark:bg-gray-700">
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900 dark:text-white">{moves}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Moves</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900 dark:text-white">{formatTime(timer)}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Time</div>
              </div>
            </div>

            {/* Puzzle Container */}
            <div className="p-6">
              <div className="flex flex-col items-center space-y-6">
                {/* Puzzle Grid */}
                <div className="relative w-[300px] h-[300px] border-2 border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
                  {tiles.map((tileNum, index) => {
                    const row = getTileRow(tileNum);
                    const col = getTileCol(tileNum);
                    const isSelected = selectedTile === index;

                    return (
                      <button
                        key={index}
                        onClick={() => handleTileClick(index)}
                        className={`absolute transition-all duration-200 hover:opacity-90 ${
                          isSelected ? 'ring-4 ring-blue-500 z-10' : ''
                        }`}
                        style={{
                          width: `${300 / puzzleSize}px`,
                          height: `${300 / puzzleSize}px`,
                          left: `${(index % puzzleSize) * (300 / puzzleSize)}px`,
                          top: `${Math.floor(index / puzzleSize) * (300 / puzzleSize)}px`,
                          backgroundImage: `url(${currentLandmark.image})`,
                          backgroundSize: '300px 300px',
                          backgroundPosition: `-${col * (300 / puzzleSize)}px -${row * (300 / puzzleSize)}px`,
                          cursor: 'pointer'
                        }}
                      />
                    );
                  })}
                </div>

                {/* Control Buttons */}
                <div className="flex space-x-4">
                  <button
                    onClick={shuffleTiles}
                    className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg"
                  >
                    <HiRefresh className="w-5 h-5" />
                    <span>Shuffle</span>
                  </button>
                  <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200 shadow-lg"
                  >
                    <HiRefresh className="w-5 h-5" />
                    <span>Reset</span>
                  </button>
                </div>

                {/* Completion Modal */}
                <AnimatePresence>
                  {isComplete && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
                      onClick={onClose}
                    >
                      <motion.div
                        initial={{ y: 50 }}
                        animate={{ y: 0 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md mx-4 text-center shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <HiSparkles className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                          Congratulations! 🎉
                        </h3>
                        <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                          You solved the puzzle in {moves} moves and {formatTime(timer)}!
                        </p>
                        
                        {isAuthenticated && (
                          <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg mb-4">
                            <p className="text-yellow-900 dark:text-yellow-300 font-semibold text-lg">
                              +25 Travel Points! 🌟
                            </p>
                          </div>
                        )}
                        
                        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mb-6">
                          <p className="text-sm text-blue-900 dark:text-blue-300 font-semibold mb-2">
                            Fun Fact:
                          </p>
                          <p className="text-sm text-blue-800 dark:text-blue-200">
                            {currentLandmark.fact}
                          </p>
                        </div>
                        <button
                          onClick={onClose}
                          className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold"
                        >
                          Awesome!
                        </button>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default TravelPuzzleGame;

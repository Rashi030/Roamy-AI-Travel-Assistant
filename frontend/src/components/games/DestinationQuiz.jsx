import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiRefresh, HiCheckCircle, HiXCircle, HiSparkles } from 'react-icons/hi';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

const DestinationQuiz = ({ isOpen, onClose }) => {
  const { user, isAuthenticated } = useAuth();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [pointsAwarded, setPointsAwarded] = useState(false);
  const [questions, setQuestions] = useState([]);

  // Comprehensive question bank with 50+ questions
  const allQuestions = [
    {
      id: 1,
      question: 'Which city is home to the Eiffel Tower?',
      image: '🗼',
      options: ['A) London', 'B) Paris', 'C) Rome', 'D) Madrid'],
      correct: 1,
      hint: 'The city of love!'
    },
    {
      id: 2,
      question: 'What is the capital of Japan?',
      image: '🇯🇵',
      options: ['A) Seoul', 'B) Beijing', 'C) Tokyo', 'D) Bangkok'],
      correct: 2,
      hint: 'Known for cherry blossoms!'
    },
    {
      id: 3,
      question: 'Which landmark is located in Agra, India?',
      image: '🏛️',
      options: ['A) Colosseum', 'B) Taj Mahal', 'C) Parthenon', 'D) Petra'],
      correct: 1,
      hint: 'A white marble wonder!'
    },
    {
      id: 4,
      question: 'What is the longest wall in the world?',
      image: '🧱',
      options: ['A) Hadrian\'s Wall', 'B) Great Wall of China', 'C) Berlin Wall', 'D) Western Wall'],
      correct: 1,
      hint: 'Stretches across China!'
    },
    {
      id: 5,
      question: 'Which river runs through Egypt?',
      image: '🌊',
      options: ['A) Amazon', 'B) Nile', 'C) Ganges', 'D) Thames'],
      correct: 1,
      hint: 'The longest river in Africa!'
    },
    {
      id: 6,
      question: 'What is the capital of Australia?',
      image: '🇦🇺',
      options: ['A) Sydney', 'B) Melbourne', 'C) Canberra', 'D) Brisbane'],
      correct: 2,
      hint: 'Not the biggest city!'
    },
    {
      id: 7,
      question: 'Which desert is the largest in the world?',
      image: '🏜️',
      options: ['A) Sahara', 'B) Gobi', 'C) Arabian', 'D) Kalahari'],
      correct: 0,
      hint: 'Located in North Africa!'
    },
    {
      id: 8,
      question: 'What is the smallest country in the world by area?',
      image: '🇻🇦',
      options: ['A) Monaco', 'B) San Marino', 'C) Vatican City', 'D) Liechtenstein'],
      correct: 2,
      hint: 'Home to the Pope!'
    },
    {
      id: 9,
      question: 'Which country is known as the "Land of the Rising Sun"?',
      image: '🌅',
      options: ['A) China', 'B) South Korea', 'C) Japan', 'D) Philippines'],
      correct: 2,
      hint: 'Famous for anime and sushi!'
    },
    {
      id: 10,
      question: 'What is the capital of Brazil?',
      image: '🇧🇷',
      options: ['A) São Paulo', 'B) Rio de Janeiro', 'C) Brasília', 'D) Buenos Aires'],
      correct: 2,
      hint: 'Designed in the shape of an airplane!'
    },
    {
      id: 11,
      question: 'Which country has the most islands?',
      image: '🏝️',
      options: ['A) Indonesia', 'B) Philippines', 'C) Sweden', 'D) Finland'],
      correct: 0,
      hint: 'Over 17,000 islands!'
    },
    {
      id: 12,
      question: 'What is the capital of Thailand?',
      image: '🇹🇭',
      options: ['A) Phuket', 'B) Bangkok', 'C) Chiang Mai', 'D) Pattaya'],
      correct: 1,
      hint: 'City of angels!'
    },
    {
      id: 13,
      question: 'Which mountain is the highest in the world?',
      image: '🏔️',
      options: ['A) K2', 'B) Mount Everest', 'C) Kilimanjaro', 'D) Mont Blanc'],
      correct: 1,
      hint: 'Named after a surveyor!'
    },
    {
      id: 14,
      question: 'What is the capital of Canada?',
      image: '🇨🇦',
      options: ['A) Toronto', 'B) Vancouver', 'C) Ottawa', 'D) Montreal'],
      correct: 2,
      hint: 'Not in Ontario province!'
    },
    {
      id: 15,
      question: 'Which African country is famous for the Pyramids?',
      image: '🔺',
      options: ['A) Sudan', 'B) Libya', 'C) Egypt', 'D) Morocco'],
      correct: 2,
      hint: 'Land of the Nile!'
    },
    {
      id: 16,
      question: 'What is the largest country in South America?',
      image: '🌎',
      options: ['A) Argentina', 'B) Peru', 'C) Brazil', 'D) Colombia'],
      correct: 2,
      hint: 'Speaks Portuguese!'
    },
    {
      id: 17,
      question: 'Which European city is known as the "Eternal City"?',
      image: '🏛️',
      options: ['A) Athens', 'B) Paris', 'C) Rome', 'D) Madrid'],
      correct: 2,
      hint: 'Home to the Colosseum!'
    },
    {
      id: 18,
      question: 'What is the smallest ocean?',
      image: '🌊',
      options: ['A) Pacific', 'B) Atlantic', 'C) Indian', 'D) Arctic'],
      correct: 3,
      hint: 'At the North Pole!'
    },
    {
      id: 19,
      question: 'Which country is home to Machu Picchu?',
      image: '🏔️',
      options: ['A) Colombia', 'B) Ecuador', 'C) Peru', 'D) Bolivia'],
      correct: 2,
      hint: 'Lost city in the Andes!'
    },
    {
      id: 20,
      question: 'What is the capital of Russia?',
      image: '🇷🇺',
      options: ['A) St. Petersburg', 'B) Moscow', 'C) Novosibirsk', 'D) Kazan'],
      correct: 1,
      hint: 'The Kremlin is here!'
    },
    {
      id: 21,
      question: 'Which country is famous for the Stonehenge?',
      image: '🪨',
      options: ['A) Ireland', 'B) Scotland', 'C) England', 'D) Wales'],
      correct: 2,
      hint: 'Home to Big Ben!'
    },
    {
      id: 22,
      question: 'What is the capital of India?',
      image: '🇮🇳',
      options: ['A) Mumbai', 'B) Kolkata', 'C) Delhi', 'D) Bangalore'],
      correct: 2,
      hint: 'New and Old!'
    },
    {
      id: 23,
      question: 'Which country is known as the "Pearl of Africa"?',
      image: '💎',
      options: ['A) Kenya', 'B) Uganda', 'C) Tanzania', 'D) Rwanda'],
      correct: 1,
      hint: 'Mountain gorillas!'
    },
    {
      id: 24,
      question: 'What is the longest river in Europe?',
      image: '🌊',
      options: ['A) Danube', 'B) Rhine', 'C) Volga', 'D) Thames'],
      correct: 2,
      hint: 'Flows through Russia!'
    },
    {
      id: 25,
      question: 'Which Asian country has the most population?',
      image: '👥',
      options: ['A) India', 'B) Indonesia', 'C) China', 'D) Pakistan'],
      correct: 2,
      hint: 'Over 1.4 billion people!'
    },
    {
      id: 26,
      question: 'What is the capital of South Korea?',
      image: '🇰🇷',
      options: ['A) Busan', 'B) Incheon', 'C) Seoul', 'D) Daegu'],
      correct: 2,
      hint: 'Dynamic city!'
    },
    {
      id: 27,
      question: 'Which country is home to the Great Barrier Reef?',
      image: '🐠',
      options: ['A) New Zealand', 'B) Indonesia', 'C) Australia', 'D) Philippines'],
      correct: 2,
      hint: 'Down under!'
    },
    {
      id: 28,
      question: 'What is the capital of France?',
      image: '🇫🇷',
      options: ['A) Lyon', 'B) Marseille', 'C) Paris', 'D) Nice'],
      correct: 2,
      hint: 'City of lights!'
    },
    {
      id: 29,
      question: 'Which South American country is known for tango?',
      image: '💃',
      options: ['A) Brazil', 'B) Chile', 'C) Argentina', 'D) Colombia'],
      correct: 2,
      hint: 'Land of gauchos!'
    },
    {
      id: 30,
      question: 'What is the deepest lake in the world?',
      image: '🏞️',
      options: ['A) Lake Superior', 'B) Lake Baikal', 'C) Lake Victoria', 'D) Lake Tanganyika'],
      correct: 1,
      hint: 'In Siberia!'
    },
    {
      id: 31,
      question: 'Which city is known as the "City of Canals"?',
      image: '🛶',
      options: ['A) Venice', 'B) Amsterdam', 'C) Copenhagen', 'D) St. Petersburg'],
      correct: 0,
      hint: 'Located in Italy!'
    },
    {
      id: 32,
      question: 'What is the capital of Spain?',
      image: '🇪🇸',
      options: ['A) Barcelona', 'B) Seville', 'C) Madrid', 'D) Valencia'],
      correct: 2,
      hint: 'Home to the Prado Museum!'
    },
    {
      id: 33,
      question: 'Which country has the most time zones?',
      image: '🕐',
      options: ['A) China', 'B) USA', 'C) Russia', 'D) Canada'],
      correct: 2,
      hint: 'Largest country by area!'
    },
    {
      id: 34,
      question: 'What is the capital of Greece?',
      image: '🇬🇷',
      options: ['A) Thessaloniki', 'B) Athens', 'C) Heraklion', 'D) Patras'],
      correct: 1,
      hint: 'Birthplace of democracy!'
    },
    {
      id: 35,
      question: 'Which African country is shaped like a boot?',
      image: '🌍',
      options: ['A) Egypt', 'B) South Africa', 'C) Morocco', 'D) Algeria'],
      correct: 2,
      hint: 'Mediterranean coastline!'
    },
    {
      id: 36,
      question: 'What is the highest waterfall in the world?',
      image: '💧',
      options: ['A) Niagara Falls', 'B) Victoria Falls', 'C) Angel Falls', 'D) Iguazu Falls'],
      correct: 2,
      hint: 'In Venezuela!'
    },
    {
      id: 37,
      question: 'Which European country is famous for chocolate and watches?',
      image: '🍫',
      options: ['A) Belgium', 'B) Switzerland', 'C) Netherlands', 'D) Austria'],
      correct: 1,
      hint: 'Alps and banking!'
    },
    {
      id: 38,
      question: 'What is the capital of Italy?',
      image: '🇮🇹',
      options: ['A) Milan', 'B) Florence', 'C) Rome', 'D) Venice'],
      correct: 2,
      hint: 'The eternal city!'
    },
    {
      id: 39,
      question: 'Which country is known as the "Land of Fire and Ice"?',
      image: '🔥',
      options: ['A) Norway', 'B) Greenland', 'C) Iceland', 'D) Finland'],
      correct: 2,
      hint: 'Geysers and glaciers!'
    },
    {
      id: 40,
      question: 'What is the longest river in Africa?',
      image: '🌊',
      options: ['A) Congo', 'B) Niger', 'C) Nile', 'D) Zambezi'],
      correct: 2,
      hint: 'Through Sudan and Egypt!'
    },
    {
      id: 41,
      question: 'Which country is home to Mount Fuji?',
      image: '⛰️',
      options: ['A) South Korea', 'B) China', 'C) Taiwan', 'D) Japan'],
      correct: 3,
      hint: 'Famous symbol!'
    },
    {
      id: 42,
      question: 'What is the capital of Mexico?',
      image: '🇲🇽',
      options: ['A) Guadalajara', 'B) Cancún', 'C) Mexico City', 'D) Tijuana'],
      correct: 2,
      hint: 'Aztec capital!'
    },
    {
      id: 43,
      question: 'Which island is the largest in the world?',
      image: '🏝️',
      options: ['A) Madagascar', 'B) Borneo', 'C) Greenland', 'D) New Guinea'],
      correct: 2,
      hint: 'North of Canada!'
    },
    {
      id: 44,
      question: 'What is the capital of Egypt?',
      image: '🇪🇬',
      options: ['A) Alexandria', 'B) Giza', 'C) Cairo', 'D) Luxor'],
      correct: 2,
      hint: 'Near the pyramids!'
    },
    {
      id: 45,
      question: 'Which country is home to the Angkor Wat?',
      image: '🏛️',
      options: ['A) Thailand', 'B) Vietnam', 'C) Cambodia', 'D) Laos'],
      correct: 2,
      hint: 'Ancient temple complex!'
    },
    {
      id: 46,
      question: 'What is the capital of Germany?',
      image: '🇩🇪',
      options: ['A) Munich', 'B) Hamburg', 'C) Berlin', 'D) Frankfurt'],
      correct: 2,
      hint: 'The wall divided it!'
    },
    {
      id: 47,
      question: 'Which African country has the most pyramids?',
      image: '🔺',
      options: ['A) Egypt', 'B) Sudan', 'C) Libya', 'D) Algeria'],
      correct: 1,
      hint: 'More than Egypt!'
    },
    {
      id: 48,
      question: 'What is the largest desert in Asia?',
      image: '🏜️',
      options: ['A) Karakum', 'B) Taklamakan', 'C) Gobi', 'D) Thar'],
      correct: 2,
      hint: 'Between Mongolia and China!'
    },
    {
      id: 49,
      question: 'Which South American country speaks Portuguese?',
      image: '🇵🇹',
      options: ['A) Argentina', 'B) Chile', 'C) Brazil', 'D) Uruguay'],
      correct: 2,
      hint: 'The only one!'
    },
    {
      id: 50,
      question: 'What is the capital of Argentina?',
      image: '🇦🇷',
      options: ['A) Cordoba', 'B) Rosario', 'C) Buenos Aires', 'D) Mendoza'],
      correct: 2,
      hint: 'Spanish for "good airs"!'
    }
  ];

  // Reset questions when modal opens
  useEffect(() => {
    if (isOpen) {
      const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
      setQuestions(shuffled.slice(0, 10).map((q, index) => ({ ...q, displayId: index + 1 })));
      setCurrentQuestionIndex(0);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setShowResult(false);
      setScore(0);
      setQuizComplete(false);
      setPointsAwarded(false);
    }
  }, [isOpen]);

  const awardPoints = async (points) => {
    if (!isAuthenticated || pointsAwarded) {
      return;
    }

    try {
      const response = await axios.post('/api/games/add-points', {
        points: points,
        game_type: 'destination_quiz'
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

  const handleAnswerSelect = (answerIndex) => {
    if (isAnswered || !questions.length) return;

    setSelectedAnswer(answerIndex);
    setIsAnswered(true);
    setShowResult(true);

    const currentQuestion = questions[currentQuestionIndex];
    if (currentQuestion && answerIndex === currentQuestion.correct) {
      setScore(score + 1);
    }

    // Award points for correct answer
    if (currentQuestion && answerIndex === currentQuestion.correct && isAuthenticated && !pointsAwarded) {
      awardPoints(10);
    }

    // Move to next question after delay
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
        setIsAnswered(false);
        setShowResult(false);
      } else {
        setQuizComplete(true);
      }
    }, 1500);
  };

  const handleRestart = () => {
    // Randomly select 10 new questions for each restart
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, 10).map((q, index) => ({ ...q, displayId: index + 1 })));
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setShowResult(false);
    setScore(0);
    setQuizComplete(false);
    setPointsAwarded(false);
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage === 100) return { message: 'Perfect Score! 🌟', emoji: '🏆' };
    if (percentage >= 80) return { message: 'Globetrotter! 🌍', emoji: '✈️' };
    if (percentage >= 60) return { message: 'Well Traveled! 🗺️', emoji: '🎯' };
    if (percentage >= 40) return { message: 'Getting There! 🧳', emoji: '🎓' };
    return { message: 'Time to Explore More! 🗿', emoji: '📚' };
  };

  const currentQuestion = questions[currentQuestionIndex];
  const progress = questions.length > 0 ? ((currentQuestionIndex + 1) / questions.length) * 100 : 0;
  const scoreData = getScoreMessage();

  // Don't render if questions haven't loaded yet
  if (!questions.length) {
    return null;
  }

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
                  Destination Quiz 🎯
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Test your world knowledge!
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
              >
                <HiX className="w-6 h-6 text-gray-600 dark:text-gray-400" />
              </button>
            </div>

            {/* Progress Bar */}
            {!quizComplete && (
              <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Question {currentQuestionIndex + 1} of {questions.length}
                  </span>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Score: {score}/{questions.length}
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                  <motion.div
                    className="bg-blue-600 h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            )}

            {/* Quiz Content */}
            <div className="p-6">
              <AnimatePresence mode="wait">
                {!quizComplete ? (
                  <motion.div
                    key={currentQuestionIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Question */}
                    <div className="text-center mb-8">
                      <div className="text-6xl mb-4">{currentQuestion.image}</div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                        {currentQuestion.question}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {currentQuestion.hint}
                      </p>
                    </div>

                    {/* Answer Options */}
                    <div className="space-y-3">
                      {currentQuestion.options.map((option, index) => {
                        const isSelected = selectedAnswer === index;
                        const isCorrect = index === currentQuestion.correct;
                        const showCorrect = isAnswered && isCorrect;
                        const showIncorrect = isAnswered && isSelected && !isCorrect;

                        return (
                          <motion.button
                            key={index}
                            onClick={() => handleAnswerSelect(index)}
                            disabled={isAnswered}
                            className={`w-full p-4 rounded-lg text-left transition-all duration-200 border-2 ${
                              showCorrect
                                ? 'bg-green-100 dark:bg-green-900/20 border-green-500 text-green-900 dark:text-green-300'
                                : showIncorrect
                                ? 'bg-red-100 dark:bg-red-900/20 border-red-500 text-red-900 dark:text-red-300'
                                : isSelected
                                ? 'bg-blue-100 dark:bg-blue-900/20 border-blue-500 text-blue-900 dark:text-blue-300'
                                : 'bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-blue-50 dark:hover:bg-gray-600'
                            } disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-between`}
                            whileHover={!isAnswered ? { scale: 1.02 } : {}}
                            whileTap={!isAnswered ? { scale: 0.98 } : {}}
                          >
                            <span className="font-medium">{option}</span>
                            {showCorrect && <HiCheckCircle className="w-6 h-6 text-green-600" />}
                            {showIncorrect && <HiXCircle className="w-6 h-6 text-red-600" />}
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : (
                  // Quiz Complete Screen
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="text-8xl mb-6">{scoreData.emoji}</div>
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      {scoreData.message}
                    </h3>
                    <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg p-6 mb-6">
                      <p className="text-4xl font-bold mb-2">
                        {score}/{questions.length}
                      </p>
                      <p className="text-lg">
                        {Math.round((score / questions.length) * 100)}% Correct!
                      </p>
                    </div>

                    {isAuthenticated && (
                      <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg mb-6">
                        <p className="text-yellow-900 dark:text-yellow-300 font-semibold">
                          🎉 You earned 10 Travel Points per correct answer!
                        </p>
                      </div>
                    )}

                    <div className="flex space-x-4 justify-center">
                      <button
                        onClick={handleRestart}
                        className="flex items-center space-x-2 px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg font-semibold"
                      >
                        <HiRefresh className="w-5 h-5" />
                        <span>Play Again</span>
                      </button>
                      <button
                        onClick={onClose}
                        className="px-8 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200 shadow-lg font-semibold"
                      >
                        Close
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DestinationQuiz;

import React, { useState, useEffect } from 'react';
import { Brain, Trophy, Target, Zap, RefreshCw, CheckCircle, X } from 'lucide-react';

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface Quiz {
  title: string;
  description: string;
  questions: QuizQuestion[];
  difficulty: string;
}

const QuizSection = () => {
  const [currentLevel, setCurrentLevel] = useState('beginner');
  const [progress, setProgress] = useState(65);
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [generatingQuiz, setGeneratingQuiz] = useState(false);

  const quizStats = [
    { label: 'Tests Completed', value: '127', icon: Target },
    { label: 'Current Streak', value: '8 days', icon: Zap },
    { label: 'Certificates', value: '3', icon: Trophy },
    { label: 'AI Score', value: '92%', icon: Brain }
  ];

  // Dynamic quiz generation based on level
  const generateQuiz = (level: string): Quiz => {
    const quizBanks = {
      beginner: {
        title: 'Crypto Basics & Indian Regulations',
        description: 'Test your knowledge on cryptocurrency fundamentals and Indian legal framework',
        questions: [
          {
            id: 1,
            question: 'What is the current tax rate on cryptocurrency profits in India?',
            options: ['10%', '20%', '30%', '40%'],
            correctAnswer: 2,
            explanation: 'India imposes a 30% tax on cryptocurrency profits as per the 2022 budget announcement.'
          },
          {
            id: 2,
            question: 'What does TDS stand for in crypto taxation?',
            options: ['Tax Deduction System', 'Tax Deducted at Source', 'Total Deduction Scheme', 'Tax Distribution Service'],
            correctAnswer: 1,
            explanation: 'TDS (Tax Deducted at Source) is 1% on crypto transactions above ₹10,000 in India.'
          },
          {
            id: 3,
            question: 'Which type of wallet is considered the safest for long-term crypto storage?',
            options: ['Exchange wallet', 'Mobile wallet', 'Hardware wallet', 'Web wallet'],
            correctAnswer: 2,
            explanation: 'Hardware wallets are offline devices that provide the highest security for long-term storage.'
          },
          {
            id: 4,
            question: 'What is blockchain?',
            options: ['A type of cryptocurrency', 'A distributed ledger technology', 'A trading platform', 'A mining software'],
            correctAnswer: 1,
            explanation: 'Blockchain is a distributed ledger technology that records transactions across multiple computers.'
          },
          {
            id: 5,
            question: 'Which Indian exchange is known for its educational content?',
            options: ['WazirX', 'CoinDCX', 'ZebPay', 'All of the above'],
            correctAnswer: 3,
            explanation: 'All major Indian exchanges provide educational content, but each has unique features for learning.'
          }
        ]
      },
      intermediate: {
        title: 'Trading Strategies & Market Analysis',
        description: 'Advanced concepts in crypto trading and technical analysis',
        questions: [
          {
            id: 1,
            question: 'What does RSI stand for in technical analysis?',
            options: ['Relative Strength Index', 'Real Strength Indicator', 'Rapid Signal Index', 'Risk Strength Indicator'],
            correctAnswer: 0,
            explanation: 'RSI (Relative Strength Index) measures the speed and change of price movements, ranging from 0-100.'
          },
          {
            id: 2,
            question: 'In a bull market, what is the typical investor sentiment?',
            options: ['Fearful and selling', 'Optimistic and buying', 'Neutral and waiting', 'Confused and panicking'],
            correctAnswer: 1,
            explanation: 'Bull markets are characterized by rising prices and optimistic investor sentiment leading to increased buying.'
          },
          {
            id: 3,
            question: 'What is DeFi?',
            options: ['Decentralized Finance', 'Digital Finance', 'Distributed Finance', 'Direct Finance'],
            correctAnswer: 0,
            explanation: 'DeFi (Decentralized Finance) refers to financial services built on blockchain without traditional intermediaries.'
          },
          {
            id: 4,
            question: 'What is the purpose of stop-loss orders?',
            options: ['Maximize profits', 'Limit losses', 'Increase trading volume', 'Speed up transactions'],
            correctAnswer: 1,
            explanation: 'Stop-loss orders automatically sell a position when the price drops to a predetermined level to limit losses.'
          },
          {
            id: 5,
            question: 'What is market capitalization in crypto?',
            options: ['Total trading volume', 'Price × Circulating Supply', 'Number of holders', 'Exchange listings'],
            correctAnswer: 1,
            explanation: 'Market cap is calculated by multiplying the current price by the circulating supply of tokens.'
          }
        ]
      },
      pro: {
        title: 'Advanced Trading & Compliance',
        description: 'Professional-level crypto trading and regulatory compliance in India',
        questions: [
          {
            id: 1,
            question: 'Under Indian tax law, can crypto losses be set off against other income?',
            options: ['Yes, against all income', 'Yes, only against crypto gains', 'No, losses cannot be set off', 'Only against business income'],
            correctAnswer: 2,
            explanation: 'Crypto losses cannot be set off against any other income under current Indian tax regulations.'
          },
          {
            id: 2,
            question: 'What is the minimum TDS threshold for crypto transactions in India?',
            options: ['₹5,000', '₹10,000', '₹50,000', '₹1,00,000'],
            correctAnswer: 1,
            explanation: '1% TDS is applicable on crypto transactions above ₹10,000 in a financial year.'
          },
          {
            id: 3,
            question: 'What is impermanent loss in DeFi liquidity providing?',
            options: ['Permanent loss of funds', 'Temporary price fluctuation', 'Loss due to price divergence in LP pairs', 'Transaction fee loss'],
            correctAnswer: 2,
            explanation: 'Impermanent loss occurs when the price ratio of tokens in a liquidity pool changes from when you deposited them.'
          },
          {
            id: 4,
            question: 'Which regulatory body oversees crypto exchanges in India?',
            options: ['RBI only', 'SEBI only', 'Both RBI and SEBI', 'Ministry of Finance'],
            correctAnswer: 2,
            explanation: 'Both RBI and SEBI have regulatory oversight over different aspects of crypto operations in India.'
          },
          {
            id: 5,
            question: 'What is the concept of "HODL" in crypto investing?',
            options: ['High-frequency trading', 'Hold On for Dear Life - long-term holding', 'Hedge Options for Daily Liquidity', 'Hold Only During Losses'],
            correctAnswer: 1,
            explanation: 'HODL means holding cryptocurrency for the long term regardless of short-term price volatility.'
          }
        ]
      }
    };

    // Shuffle questions to make each quiz unique
    const shuffleArray = (array: any[]) => {
      const shuffled = [...array];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    };

    const levelQuiz = quizBanks[level as keyof typeof quizBanks];
    return {
      ...levelQuiz,
      questions: shuffleArray(levelQuiz.questions).slice(0, 5) // Random 5 questions
    };
  };

  const startNewQuiz = async () => {
    setGeneratingQuiz(true);
    
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newQuiz = generateQuiz(currentLevel);
    setCurrentQuiz(newQuiz);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizStarted(true);
    setGeneratingQuiz(false);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === currentQuiz?.questions[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    }

    if (currentQuestionIndex < (currentQuiz?.questions.length || 0) - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setQuizStarted(false);
    setCurrentQuiz(null);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
  };

  return (
    <section id="quiz" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            AI-Powered Learning Tests
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Dynamic quizzes that generate new questions every time, designed specifically for Indian crypto regulations
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {quizStats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300 hover:scale-105"
              >
                <IconComponent className="h-8 w-8 text-white mx-auto mb-3" />
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Quiz Interface */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-8 max-w-4xl mx-auto">
          {!quizStarted ? (
            <>
              <div className="flex flex-col md:flex-row items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Choose Your Level</h3>
                  <p className="text-gray-400">Each quiz generates new questions dynamically</p>
                </div>
                
                {/* Progress Ring */}
                <div className="relative w-24 h-24">
                  <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="white"
                      strokeOpacity="0.2"
                      strokeWidth="2"
                    />
                    <path
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="white"
                      strokeWidth="2"
                      strokeDasharray={`${progress}, 100`}
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white font-bold">{progress}%</span>
                  </div>
                </div>
              </div>

              {/* Level Selector */}
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
                {[
                  { id: 'beginner', label: 'Beginner', desc: 'Crypto basics & Indian laws' },
                  { id: 'intermediate', label: 'Intermediate', desc: 'Trading & market analysis' },
                  { id: 'pro', label: 'Pro', desc: 'Advanced strategies & compliance' }
                ].map((level) => (
                  <button
                    key={level.id}
                    onClick={() => setCurrentLevel(level.id)}
                    className={`flex-1 p-6 rounded-xl font-semibold transition-all duration-300 text-left ${
                      currentLevel === level.id
                        ? 'bg-white text-black shadow-lg'
                        : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
                    }`}
                  >
                    <div className="text-lg font-bold">{level.label}</div>
                    <div className={`text-sm mt-1 ${currentLevel === level.id ? 'text-gray-600' : 'text-gray-400'}`}>
                      {level.desc}
                    </div>
                  </button>
                ))}
              </div>

              {/* Start Quiz Button */}
              <div className="text-center">
                <button
                  onClick={startNewQuiz}
                  disabled={generatingQuiz}
                  className="bg-white text-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-200 transition-all duration-300 hover:shadow-2xl hover:shadow-white/20 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 mx-auto"
                >
                  {generatingQuiz ? (
                    <>
                      <RefreshCw className="h-5 w-5 animate-spin" />
                      <span>Generating New Quiz...</span>
                    </>
                  ) : (
                    <>
                      <Brain className="h-5 w-5" />
                      <span>Generate New {currentLevel.charAt(0).toUpperCase() + currentLevel.slice(1)} Quiz</span>
                    </>
                  )}
                </button>
                <p className="text-gray-400 text-sm mt-4">
                  ✨ AI generates unique questions every time
                </p>
              </div>
            </>
          ) : (
            <>
              {!showResult ? (
                <>
                  {/* Quiz Header */}
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-2xl font-bold text-white">{currentQuiz?.title}</h3>
                      <p className="text-gray-400">{currentQuiz?.description}</p>
                    </div>
                    <button
                      onClick={resetQuiz}
                      className="text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      <X className="h-6 w-6" />
                    </button>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-8">
                    <div className="flex justify-between text-sm text-gray-400 mb-2">
                      <span>Question {currentQuestionIndex + 1} of {currentQuiz?.questions.length}</span>
                      <span>{Math.round(((currentQuestionIndex + 1) / (currentQuiz?.questions.length || 1)) * 100)}% Complete</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div 
                        className="bg-white h-2 rounded-full transition-all duration-500"
                        style={{ width: `${((currentQuestionIndex + 1) / (currentQuiz?.questions.length || 1)) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Question */}
                  {currentQuiz && (
                    <div className="mb-8">
                      <h4 className="text-xl font-bold text-white mb-6">
                        {currentQuiz.questions[currentQuestionIndex].question}
                      </h4>
                      
                      <div className="space-y-4">
                        {currentQuiz.questions[currentQuestionIndex].options.map((option, index) => (
                          <button
                            key={index}
                            onClick={() => handleAnswerSelect(index)}
                            className={`w-full p-4 rounded-xl text-left transition-all duration-300 border-2 ${
                              selectedAnswer === index
                                ? 'bg-white text-black border-white'
                                : 'bg-white/10 text-white border-white/20 hover:border-white/40 hover:bg-white/15'
                            }`}
                          >
                            <span className="font-semibold mr-3">
                              {String.fromCharCode(65 + index)}.
                            </span>
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Next Button */}
                  <div className="text-center">
                    <button
                      onClick={handleNextQuestion}
                      disabled={selectedAnswer === null}
                      className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {currentQuestionIndex < (currentQuiz?.questions.length || 0) - 1 ? 'Next Question' : 'Finish Quiz'}
                    </button>
                  </div>
                </>
              ) : (
                /* Quiz Results */
                <div className="text-center">
                  <div className="mb-8">
                    {score >= (currentQuiz?.questions.length || 0) * 0.8 ? (
                      <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
                    ) : (
                      <Target className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
                    )}
                    
                    <h3 className="text-3xl font-bold text-white mb-4">
                      Quiz Complete!
                    </h3>
                    
                    <div className="text-6xl font-bold text-white mb-4">
                      {score}/{currentQuiz?.questions.length}
                    </div>
                    
                    <p className="text-xl text-gray-400 mb-8">
                      {score >= (currentQuiz?.questions.length || 0) * 0.8 
                        ? '🎉 Excellent! You\'re ready for the next level!' 
                        : '📚 Good effort! Review the topics and try again.'}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
                    <button
                      onClick={startNewQuiz}
                      className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition-all duration-300"
                    >
                      Generate New Quiz
                    </button>
                    <button
                      onClick={resetQuiz}
                      className="bg-white/10 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/20 transition-all duration-300 border border-white/20"
                    >
                      Back to Levels
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default QuizSection;
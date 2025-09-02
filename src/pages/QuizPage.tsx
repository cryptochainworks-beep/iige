import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Brain, Trophy, Target, Zap, RefreshCw, CheckCircle, X, ArrowLeft, Home } from 'lucide-react';

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

interface Quiz {
  title: string;
  description: string;
  questions: QuizQuestion[];
  difficulty: string;
}

const QuizPage = () => {
  const { level } = useParams<{ level: string }>();
  const navigate = useNavigate();
  const [currentDifficulty, setCurrentDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [generatingQuiz, setGeneratingQuiz] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  // Comprehensive question banks for each level and difficulty
  const questionBanks = {
    beginner: {
      easy: [
        {
          id: 1,
          question: 'What is Bitcoin?',
          options: ['A bank', 'A digital currency', 'A company', 'A website'],
          correctAnswer: 1,
          explanation: 'Bitcoin is the first and most well-known cryptocurrency, created by Satoshi Nakamoto in 2009.',
          difficulty: 'easy' as const
        },
        {
          id: 2,
          question: 'What does "HODL" mean in crypto?',
          options: ['Hold On for Dear Life', 'High Order Digital Ledger', 'Hedge Options Daily Limit', 'Hold Only During Loss'],
          correctAnswer: 0,
          explanation: 'HODL originated from a misspelled "hold" and now means holding cryptocurrency long-term regardless of price volatility.',
          difficulty: 'easy' as const
        },
        {
          id: 3,
          question: 'Which is the safest way to store cryptocurrency?',
          options: ['Exchange wallet', 'Hardware wallet', 'Paper wallet', 'Mobile app'],
          correctAnswer: 1,
          explanation: 'Hardware wallets are offline devices that provide the highest security for storing cryptocurrency.',
          difficulty: 'easy' as const
        },
        {
          id: 4,
          question: 'What is blockchain?',
          options: ['A type of cryptocurrency', 'A distributed ledger technology', 'A trading platform', 'A mining software'],
          correctAnswer: 1,
          explanation: 'Blockchain is a distributed ledger technology that records transactions across multiple computers securely.',
          difficulty: 'easy' as const
        },
        {
          id: 5,
          question: 'What is the current tax rate on crypto profits in India?',
          options: ['10%', '20%', '30%', '40%'],
          correctAnswer: 2,
          explanation: 'India imposes a 30% tax on cryptocurrency profits as per the 2022 budget announcement.',
          difficulty: 'easy' as const
        },
        {
          id: 6,
          question: 'What does TDS stand for in crypto taxation?',
          options: ['Tax Deduction System', 'Tax Deducted at Source', 'Total Deduction Scheme', 'Tax Distribution Service'],
          correctAnswer: 1,
          explanation: 'TDS (Tax Deducted at Source) is 1% on crypto transactions above ₹10,000 in India.',
          difficulty: 'easy' as const
        },
        {
          id: 7,
          question: 'Which Indian exchange is most popular for beginners?',
          options: ['WazirX', 'CoinDCX', 'ZebPay', 'All are good options'],
          correctAnswer: 3,
          explanation: 'All major Indian exchanges offer beginner-friendly features, but each has unique advantages.',
          difficulty: 'easy' as const
        },
        {
          id: 8,
          question: 'What is a cryptocurrency wallet?',
          options: ['A physical wallet', 'Software to store crypto keys', 'A bank account', 'A trading platform'],
          correctAnswer: 1,
          explanation: 'A crypto wallet is software that stores your private keys and allows you to send and receive cryptocurrency.',
          difficulty: 'easy' as const
        }
      ],
      medium: [
        {
          id: 1,
          question: 'What is the minimum TDS threshold for crypto transactions in India?',
          options: ['₹5,000', '₹10,000', '₹50,000', '₹1,00,000'],
          correctAnswer: 1,
          explanation: '1% TDS is applicable on crypto transactions above ₹10,000 in a financial year.',
          difficulty: 'medium' as const
        },
        {
          id: 2,
          question: 'What is a smart contract?',
          options: ['A legal document', 'Self-executing code on blockchain', 'A trading strategy', 'A type of wallet'],
          correctAnswer: 1,
          explanation: 'Smart contracts are self-executing contracts with terms directly written into code on the blockchain.',
          difficulty: 'medium' as const
        },
        {
          id: 3,
          question: 'What is DeFi?',
          options: ['Decentralized Finance', 'Digital Finance', 'Distributed Finance', 'Direct Finance'],
          correctAnswer: 0,
          explanation: 'DeFi (Decentralized Finance) refers to financial services built on blockchain without traditional intermediaries.',
          difficulty: 'medium' as const
        },
        {
          id: 4,
          question: 'What is staking in cryptocurrency?',
          options: ['Buying and holding', 'Lending crypto for rewards', 'Mining with hardware', 'Trading frequently'],
          correctAnswer: 1,
          explanation: 'Staking involves locking up cryptocurrency to support network operations and earn rewards.',
          difficulty: 'medium' as const
        },
        {
          id: 5,
          question: 'What is market capitalization in crypto?',
          options: ['Total trading volume', 'Price × Circulating Supply', 'Number of holders', 'Exchange listings'],
          correctAnswer: 1,
          explanation: 'Market cap is calculated by multiplying the current price by the circulating supply of tokens.',
          difficulty: 'medium' as const
        },
        {
          id: 6,
          question: 'What is a fork in blockchain?',
          options: ['A trading tool', 'A change in blockchain protocol', 'A type of wallet', 'A mining method'],
          correctAnswer: 1,
          explanation: 'A fork is a change to the blockchain protocol rules, which can be soft (backward compatible) or hard (not backward compatible).',
          difficulty: 'medium' as const
        }
      ],
      hard: [
        {
          id: 1,
          question: 'Under Indian tax law, can crypto losses be set off against other income?',
          options: ['Yes, against all income', 'Yes, only against crypto gains', 'No, losses cannot be set off', 'Only against business income'],
          correctAnswer: 2,
          explanation: 'Crypto losses cannot be set off against any other income under current Indian tax regulations.',
          difficulty: 'hard' as const
        },
        {
          id: 2,
          question: 'What is impermanent loss in DeFi?',
          options: ['Permanent loss of funds', 'Temporary price fluctuation', 'Loss due to price divergence in LP pairs', 'Transaction fee loss'],
          correctAnswer: 2,
          explanation: 'Impermanent loss occurs when the price ratio of tokens in a liquidity pool changes from when you deposited them.',
          difficulty: 'hard' as const
        },
        {
          id: 3,
          question: 'Which consensus mechanism does Ethereum 2.0 use?',
          options: ['Proof of Work', 'Proof of Stake', 'Delegated Proof of Stake', 'Proof of Authority'],
          correctAnswer: 1,
          explanation: 'Ethereum transitioned to Proof of Stake with Ethereum 2.0, making it more energy efficient.',
          difficulty: 'hard' as const
        },
        {
          id: 4,
          question: 'What is MEV in blockchain?',
          options: ['Maximum Extractable Value', 'Minimum Exchange Value', 'Market Efficiency Value', 'Miner Extra Value'],
          correctAnswer: 0,
          explanation: 'MEV refers to the maximum value that can be extracted from block production in excess of standard block rewards.',
          difficulty: 'hard' as const
        },
        {
          id: 5,
          question: 'What is a flash loan in DeFi?',
          options: ['Quick personal loan', 'Uncollateralized loan within one transaction', 'Fast crypto exchange', 'Instant withdrawal'],
          correctAnswer: 1,
          explanation: 'Flash loans are uncollateralized loans that must be borrowed and repaid within the same blockchain transaction.',
          difficulty: 'hard' as const
        }
      ]
    },
    intermediate: {
      easy: [
        {
          id: 1,
          question: 'What does RSI stand for in technical analysis?',
          options: ['Relative Strength Index', 'Real Strength Indicator', 'Rapid Signal Index', 'Risk Strength Indicator'],
          correctAnswer: 0,
          explanation: 'RSI (Relative Strength Index) measures the speed and change of price movements, ranging from 0-100.',
          difficulty: 'easy' as const
        },
        {
          id: 2,
          question: 'What is a bull market?',
          options: ['Falling prices', 'Rising prices', 'Stable prices', 'Volatile prices'],
          correctAnswer: 1,
          explanation: 'A bull market is characterized by rising prices and optimistic investor sentiment.',
          difficulty: 'easy' as const
        },
        {
          id: 3,
          question: 'What is the purpose of stop-loss orders?',
          options: ['Maximize profits', 'Limit losses', 'Increase trading volume', 'Speed up transactions'],
          correctAnswer: 1,
          explanation: 'Stop-loss orders automatically sell a position when the price drops to a predetermined level to limit losses.',
          difficulty: 'easy' as const
        },
        {
          id: 4,
          question: 'What is dollar-cost averaging (DCA)?',
          options: ['Buying all at once', 'Regular fixed amount investments', 'Selling at peaks', 'Day trading strategy'],
          correctAnswer: 1,
          explanation: 'DCA involves investing a fixed amount regularly regardless of price, reducing the impact of volatility.',
          difficulty: 'easy' as const
        },
        {
          id: 5,
          question: 'What is a candlestick chart?',
          options: ['A type of cryptocurrency', 'A price visualization tool', 'A trading platform', 'A wallet type'],
          correctAnswer: 1,
          explanation: 'Candlestick charts show price movements over time with open, high, low, and close prices.',
          difficulty: 'easy' as const
        }
      ],
      medium: [
        {
          id: 1,
          question: 'What is the Fibonacci retracement tool used for?',
          options: ['Calculating profits', 'Identifying support/resistance levels', 'Setting stop losses', 'Measuring volume'],
          correctAnswer: 1,
          explanation: 'Fibonacci retracement helps identify potential support and resistance levels based on mathematical ratios.',
          difficulty: 'medium' as const
        },
        {
          id: 2,
          question: 'What is leverage in crypto trading?',
          options: ['Using borrowed money to trade', 'A type of cryptocurrency', 'A trading platform', 'A security feature'],
          correctAnswer: 0,
          explanation: 'Leverage allows traders to control larger positions with smaller capital by borrowing funds.',
          difficulty: 'medium' as const
        },
        {
          id: 3,
          question: 'What is arbitrage trading?',
          options: ['Random trading', 'Profit from price differences across exchanges', 'Long-term holding', 'Technical analysis'],
          correctAnswer: 1,
          explanation: 'Arbitrage involves buying and selling the same asset on different exchanges to profit from price differences.',
          difficulty: 'medium' as const
        },
        {
          id: 4,
          question: 'What is a liquidity pool?',
          options: ['A trading strategy', 'Funds locked in smart contracts for trading', 'A type of wallet', 'A mining pool'],
          correctAnswer: 1,
          explanation: 'Liquidity pools are smart contracts containing funds that enable decentralized trading and lending.',
          difficulty: 'medium' as const
        }
      ],
      hard: [
        {
          id: 1,
          question: 'What is the Sharpe ratio in portfolio management?',
          options: ['Risk-adjusted return measure', 'Price volatility indicator', 'Trading volume metric', 'Market cap ratio'],
          correctAnswer: 0,
          explanation: 'The Sharpe ratio measures risk-adjusted returns by comparing excess return to standard deviation.',
          difficulty: 'hard' as const
        },
        {
          id: 2,
          question: 'What is options trading in crypto?',
          options: ['Spot trading', 'Derivative contracts for future buying/selling rights', 'Staking rewards', 'Mining contracts'],
          correctAnswer: 1,
          explanation: 'Options give the right (but not obligation) to buy or sell an asset at a specific price before expiration.',
          difficulty: 'hard' as const
        },
        {
          id: 3,
          question: 'What is gamma in options trading?',
          options: ['Rate of change of delta', 'Time decay', 'Volatility measure', 'Strike price'],
          correctAnswer: 0,
          explanation: 'Gamma measures the rate of change of delta with respect to changes in the underlying asset price.',
          difficulty: 'hard' as const
        }
      ]
    },
    pro: {
      easy: [
        {
          id: 1,
          question: 'What is yield farming?',
          options: ['Growing crops', 'Earning rewards by providing liquidity', 'Mining cryptocurrency', 'Trading strategies'],
          correctAnswer: 1,
          explanation: 'Yield farming involves providing liquidity to DeFi protocols in exchange for token rewards.',
          difficulty: 'easy' as const
        },
        {
          id: 2,
          question: 'What is a DAO?',
          options: ['Decentralized Autonomous Organization', 'Digital Asset Operation', 'Direct Access Order', 'Data Analysis Output'],
          correctAnswer: 0,
          explanation: 'A DAO is an organization governed by smart contracts and token holders rather than traditional management.',
          difficulty: 'easy' as const
        },
        {
          id: 3,
          question: 'What is slippage in trading?',
          options: ['Trading fees', 'Price difference between expected and actual execution', 'Network congestion', 'Wallet security'],
          correctAnswer: 1,
          explanation: 'Slippage occurs when the actual execution price differs from the expected price due to market movement.',
          difficulty: 'easy' as const
        }
      ],
      medium: [
        {
          id: 1,
          question: 'What is the difference between Layer 1 and Layer 2 blockchains?',
          options: ['Speed vs Security', 'Base protocol vs Scaling solution', 'Public vs Private', 'Centralized vs Decentralized'],
          correctAnswer: 1,
          explanation: 'Layer 1 is the base blockchain protocol, while Layer 2 provides scaling solutions built on top.',
          difficulty: 'medium' as const
        },
        {
          id: 2,
          question: 'What is Total Value Locked (TVL) in DeFi?',
          options: ['Total trading volume', 'Total assets deposited in protocols', 'Total number of users', 'Total transaction fees'],
          correctAnswer: 1,
          explanation: 'TVL represents the total value of assets locked in DeFi protocols, indicating their usage and trust.',
          difficulty: 'medium' as const
        },
        {
          id: 3,
          question: 'What is a governance token?',
          options: ['A trading token', 'Token that gives voting rights in protocol decisions', 'A stablecoin', 'A utility token'],
          correctAnswer: 1,
          explanation: 'Governance tokens allow holders to vote on protocol changes and participate in decentralized governance.',
          difficulty: 'medium' as const
        }
      ],
      hard: [
        {
          id: 1,
          question: 'What is the Trilemma in blockchain?',
          options: ['Security, Scalability, Decentralization trade-offs', 'Three types of consensus', 'Three blockchain layers', 'Three trading strategies'],
          correctAnswer: 0,
          explanation: 'The blockchain trilemma states that it\'s difficult to achieve security, scalability, and decentralization simultaneously.',
          difficulty: 'hard' as const
        },
        {
          id: 2,
          question: 'What is Maximum Extractable Value (MEV)?',
          options: ['Maximum token supply', 'Profit from transaction ordering', 'Highest trading volume', 'Peak market cap'],
          correctAnswer: 1,
          explanation: 'MEV is the maximum profit that can be extracted by reordering, including, or excluding transactions in a block.',
          difficulty: 'hard' as const
        },
        {
          id: 3,
          question: 'What is a zero-knowledge proof?',
          options: ['No documentation needed', 'Proving knowledge without revealing information', 'Anonymous transactions', 'Private keys'],
          correctAnswer: 1,
          explanation: 'Zero-knowledge proofs allow one party to prove they know something without revealing the actual information.',
          difficulty: 'hard' as const
        }
      ]
    }
  };

  const generateQuiz = (level: string, difficulty: 'easy' | 'medium' | 'hard'): Quiz => {
    const levelQuestions = questionBanks[level as keyof typeof questionBanks];
    const difficultyQuestions = levelQuestions[difficulty];
    
    // Shuffle and select 5 random questions
    const shuffled = [...difficultyQuestions].sort(() => Math.random() - 0.5);
    const selectedQuestions = shuffled.slice(0, Math.min(5, shuffled.length));

    const difficultyLabels = {
      easy: 'Easy',
      medium: 'Medium', 
      hard: 'Hard'
    };

    return {
      title: `${level?.charAt(0).toUpperCase()}${level?.slice(1)} Level - ${difficultyLabels[difficulty]}`,
      description: `Test your ${level} knowledge with ${difficulty} questions`,
      questions: selectedQuestions,
      difficulty: difficulty
    };
  };

  const startNewQuiz = async () => {
    setGeneratingQuiz(true);
    
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newQuiz = generateQuiz(level || 'beginner', currentDifficulty);
    setCurrentQuiz(newQuiz);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setShowExplanation(false);
    setScore(0);
    setQuizStarted(true);
    setGeneratingQuiz(false);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === currentQuiz?.questions[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    }

    if (currentQuestionIndex < (currentQuiz?.questions.length || 0) - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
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
    setShowExplanation(false);
    setScore(0);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'hard': return 'text-red-400';
      default: return 'text-white';
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="bg-black/90 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => navigate('/')}
              className="flex items-center space-x-2 text-white hover:text-gray-300 transition-colors duration-200"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Home</span>
            </button>
            
            <div className="flex items-center space-x-2">
              <Brain className="h-6 w-6 text-white" />
              <span className="text-lg font-bold">
                {level?.charAt(0).toUpperCase()}{level?.slice(1)} Quiz
              </span>
            </div>

            <button
              onClick={() => navigate('/')}
              className="text-white hover:text-gray-300 transition-colors duration-200"
            >
              <Home className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!quizStarted ? (
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {level?.charAt(0).toUpperCase()}{level?.slice(1)} Level Quiz
            </h1>
            <p className="text-xl text-gray-400 mb-12">
              Choose your difficulty and test your knowledge with dynamically generated questions
            </p>

            {/* Difficulty Selector */}
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-12 max-w-2xl mx-auto">
              {[
                { id: 'easy', label: 'Easy', desc: 'Fundamental concepts', color: 'text-green-400' },
                { id: 'medium', label: 'Medium', desc: 'Intermediate topics', color: 'text-yellow-400' },
                { id: 'hard', label: 'Hard', desc: 'Advanced concepts', color: 'text-red-400' }
              ].map((difficulty) => (
                <button
                  key={difficulty.id}
                  onClick={() => setCurrentDifficulty(difficulty.id as 'easy' | 'medium' | 'hard')}
                  className={`flex-1 p-6 rounded-xl font-semibold transition-all duration-300 text-left border-2 ${
                    currentDifficulty === difficulty.id
                      ? 'bg-white text-black border-white shadow-lg'
                      : 'bg-white/10 text-white hover:bg-white/20 border-white/20'
                  }`}
                >
                  <div className={`text-lg font-bold ${currentDifficulty === difficulty.id ? 'text-black' : difficulty.color}`}>
                    {difficulty.label}
                  </div>
                  <div className={`text-sm mt-1 ${currentDifficulty === difficulty.id ? 'text-gray-600' : 'text-gray-400'}`}>
                    {difficulty.desc}
                  </div>
                </button>
              ))}
            </div>

            {/* Start Quiz Button */}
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
                  <span>Generate New {currentDifficulty.charAt(0).toUpperCase() + currentDifficulty.slice(1)} Quiz</span>
                </>
              )}
            </button>
            <p className="text-gray-400 text-sm mt-4">
              ✨ AI generates unique questions every time
            </p>
          </div>
        ) : (
          <div className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-8">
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
                    <span className={getDifficultyColor(currentDifficulty)}>
                      {currentDifficulty.toUpperCase()} DIFFICULTY
                    </span>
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
                      {currentQuiz.questions[currentQuestionIndex].options.map((option, index) => {
                        let buttonClass = 'w-full p-4 rounded-xl text-left transition-all duration-300 border-2 ';
                        
                        if (showExplanation) {
                          if (index === currentQuiz.questions[currentQuestionIndex].correctAnswer) {
                            buttonClass += 'bg-green-500/20 text-white border-green-500';
                          } else if (selectedAnswer === index) {
                            buttonClass += 'bg-red-500/20 text-white border-red-500';
                          } else {
                            buttonClass += 'bg-white/5 text-gray-400 border-white/10';
                          }
                        } else if (selectedAnswer === index) {
                          buttonClass += 'bg-white text-black border-white';
                        } else {
                          buttonClass += 'bg-white/10 text-white border-white/20 hover:border-white/40 hover:bg-white/15';
                        }

                        return (
                          <button
                            key={index}
                            onClick={() => !showExplanation && handleAnswerSelect(index)}
                            disabled={showExplanation}
                            className={buttonClass}
                          >
                            <span className="font-semibold mr-3">
                              {String.fromCharCode(65 + index)}.
                            </span>
                            {option}
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation */}
                    {showExplanation && (
                      <div className="mt-6 p-4 bg-white/10 border border-white/20 rounded-xl">
                        <h5 className="font-semibold text-white mb-2">Explanation:</h5>
                        <p className="text-gray-300">
                          {currentQuiz.questions[currentQuestionIndex].explanation}
                        </p>
                      </div>
                    )}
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
                  
                  <div className={`text-2xl font-bold mb-4 ${getDifficultyColor(currentDifficulty)}`}>
                    {currentDifficulty.toUpperCase()} DIFFICULTY
                  </div>
                  
                  <p className="text-xl text-gray-400 mb-8">
                    {score >= (currentQuiz?.questions.length || 0) * 0.8 
                      ? '🎉 Excellent! You\'re mastering this level!' 
                      : '📚 Good effort! Try a different difficulty or review the topics.'}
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
                    Change Difficulty
                  </button>
                  <button
                    onClick={() => navigate('/')}
                    className="bg-white/10 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/20 transition-all duration-300 border border-white/20"
                  >
                    Back to Home
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizPage;
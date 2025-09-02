import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, TrendingUp, Brain, ChevronRight } from 'lucide-react';

const LearningLevels = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const navigate = useNavigate();

  const levels = [
    {
      id: 1,
      title: 'Beginner',
      icon: BookOpen,
      description: 'Start your crypto journey',
      topics: [
        'What is Cryptocurrency?',
        'Blockchain Basics',
        'Setting up Wallets',
        'Safety & Security',
        'Indian Legal Framework'
      ],
      color: 'from-white/20 to-white/5',
      students: '10K+'
    },
    {
      id: 2,
      title: 'Intermediate',
      icon: TrendingUp,
      description: 'Master trading fundamentals',
      topics: [
        'Reading Trading Charts',
        'Buy/Sell Strategies',
        'NFTs & Digital Assets',
        'DeFi Basics',
        'Risk Management'
      ],
      color: 'from-white/15 to-white/3',
      students: '5K+'
    },
    {
      id: 3,
      title: 'Pro',
      icon: Brain,
      description: 'Advanced strategies & compliance',
      topics: [
        'Advanced Trading',
        'Crypto Taxes in India',
        'Portfolio Management',
        'Regulatory Compliance',
        'Professional Certification'
      ],
      color: 'from-white/10 to-white/2',
      students: '2K+'
    }
  ];

  return (
    <section id="learning" className="py-20 bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Choose Your Learning Path
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Structured courses designed for Indian learners, from absolute beginner to crypto professional
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {levels.map((level, index) => {
            const IconComponent = level.icon;
            return (
              <div
                key={level.id}
                className={`relative p-8 rounded-2xl border-2 border-black/10 cursor-pointer transition-all duration-500 transform hover:scale-105 hover:shadow-2xl ${
                  hoveredCard === index ? 'bg-black text-white border-black' : 'bg-white'
                }`}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="text-center">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-6 transition-all duration-300 ${
                    hoveredCard === index ? 'bg-white/20' : 'bg-black/10'
                  }`}>
                    <IconComponent className={`h-8 w-8 ${hoveredCard === index ? 'text-white' : 'text-black'}`} />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2">{level.title}</h3>
                  <p className={`text-lg mb-6 ${hoveredCard === index ? 'text-gray-300' : 'text-gray-600'}`}>
                    {level.description}
                  </p>
                  
                  <div className="text-left space-y-3 mb-6">
                    {level.topics.map((topic, topicIndex) => (
                      <div key={topicIndex} className="flex items-center space-x-2">
                        <ChevronRight className={`h-4 w-4 ${hoveredCard === index ? 'text-white' : 'text-black'}`} />
                        <span className="text-sm">{topic}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className={`text-sm mb-6 ${hoveredCard === index ? 'text-gray-400' : 'text-gray-500'}`}>
                    {level.students} students enrolled
                  </div>
                  
                  <button className={`w-full py-3 rounded-full font-semibold transition-all duration-300 ${
                    hoveredCard === index 
                      ? 'bg-white text-black hover:bg-gray-200' 
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                  onClick={() => navigate(`/quiz/${level.title.toLowerCase()}`)}>
                    Start {level.title} Course
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LearningLevels;
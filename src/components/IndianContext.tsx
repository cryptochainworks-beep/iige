import React from 'react';
import { Shield, Scale, AlertTriangle, Users } from 'lucide-react';

const IndianContext = () => {
  const topics = [
    {
      icon: Scale,
      title: 'Crypto Taxation in India',
      description: 'Understanding 30% tax on crypto gains, TDS, and compliance requirements',
      points: [
        '30% tax on crypto profits',
        '1% TDS on crypto transactions',
        'No set-off against other income',
        'Gift tax implications'
      ]
    },
    {
      icon: Shield,
      title: 'RBI Guidelines & Legal Landscape',
      description: 'Current regulatory framework and banking relationships',
      points: [
        'RBI\'s current stance on crypto',
        'Banking channel restrictions',
        'CBDC developments',
        'Future regulatory outlook'
      ]
    },
    {
      icon: AlertTriangle,
      title: 'Safety Tips for Indian Investors',
      description: 'Best practices for secure crypto investing in India',
      points: [
        'Choosing compliant exchanges',
        'KYC and documentation',
        'Secure wallet practices',
        'Avoiding fraud schemes'
      ]
    },
    {
      icon: Users,
      title: 'Community Guidelines',
      description: 'Building a responsible crypto community in India',
      points: [
        'Educational approach first',
        'Risk awareness training',
        'Peer learning networks',
        'Mentorship programs'
      ]
    }
  ];

  return (
    <section className="py-20 bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Crypto in India
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Navigate the Indian crypto landscape with confidence - from taxation to compliance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {topics.map((topic, index) => {
            const IconComponent = topic.icon;
            return (
              <div
                key={index}
                className="bg-black/5 border-2 border-black/10 rounded-2xl p-8 hover:border-black/30 transition-all duration-300 hover:shadow-xl group"
              >
                <div className="flex items-center mb-6">
                  <div className="bg-black/10 rounded-full p-3 mr-4 group-hover:bg-black/20 transition-all duration-300">
                    <IconComponent className="h-6 w-6 text-black" />
                  </div>
                  <h3 className="text-xl font-bold">{topic.title}</h3>
                </div>
                
                <p className="text-gray-600 mb-6">{topic.description}</p>
                
                <ul className="space-y-3">
                  {topic.points.map((point, pointIndex) => (
                    <li key={pointIndex} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-black rounded-full"></div>
                      <span className="text-sm">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Featured Article */}
        <div className="bg-black text-white rounded-2xl p-8 md:p-12">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-6">
              Complete Guide: Crypto Trading in India 2025
            </h3>
            <p className="text-gray-300 mb-8 text-lg">
              Everything you need to know about legal crypto trading, tax implications, and compliance in India
            </p>
            <button className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition-all duration-300 hover:shadow-lg hover:shadow-white/20">
              Download Free Guide
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndianContext;
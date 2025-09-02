import React from 'react';
import { MessageCircle, Users, Heart, ExternalLink } from 'lucide-react';

const CommunityHub = () => {
  const communityStats = [
    { label: 'Active Members', value: '25K+', icon: Users },
    { label: 'Daily Discussions', value: '500+', icon: MessageCircle },
    { label: 'Success Stories', value: '1.2K', icon: Heart }
  ];

  return (
    <section id="community" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Join the SemiCrypto Community
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Connect with fellow learners, share insights, and grow together in India's most active crypto education community
          </p>
        </div>

        {/* Community Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {communityStats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className="text-center bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-8 hover:bg-white/10 transition-all duration-300"
              >
                <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <IconComponent className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Community Platforms */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Discord */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-8 hover:border-white/40 transition-all duration-300">
            <div className="flex items-center mb-6">
              <div className="bg-white/10 rounded-full p-3 mr-4">
                <MessageCircle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Discord Community</h3>
                <p className="text-gray-400">Real-time discussions & support</p>
              </div>
            </div>
            
            <ul className="space-y-3 mb-6 text-gray-300">
              <li>• Live trading discussions</li>
              <li>• Daily market analysis</li>
              <li>• Beginner-friendly channels</li>
              <li>• Expert AMAs & webinars</li>
            </ul>
            
            <button className="w-full bg-white text-black py-3 rounded-full font-semibold hover:bg-gray-200 transition-all duration-300 flex items-center justify-center space-x-2">
              <span>Join Discord</span>
              <ExternalLink className="h-4 w-4" />
            </button>
          </div>

          {/* Telegram */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-8 hover:border-white/40 transition-all duration-300">
            <div className="flex items-center mb-6">
              <div className="bg-white/10 rounded-full p-3 mr-4">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Telegram Channel</h3>
                <p className="text-gray-400">Daily updates & alerts</p>
              </div>
            </div>
            
            <ul className="space-y-3 mb-6 text-gray-300">
              <li>• Market alerts & signals</li>
              <li>• Daily learning content</li>
              <li>• Quick Q&A support</li>
              <li>• News & regulatory updates</li>
            </ul>
            
            <button className="w-full bg-white text-black py-3 rounded-full font-semibold hover:bg-gray-200 transition-all duration-300 flex items-center justify-center space-x-2">
              <span>Join Telegram</span>
              <ExternalLink className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Featured Forum Topics */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Active Discussions</h3>
          <div className="space-y-4">
            {[
              { title: 'Best crypto exchanges for beginners in India?', replies: 23, time: '2h ago' },
              { title: 'How to calculate crypto taxes for 2025 filing?', replies: 45, time: '4h ago' },
              { title: 'Solana vs Ethereum: Which to choose in 2025?', replies: 67, time: '6h ago' }
            ].map((topic, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/20 rounded-xl p-4 hover:bg-white/10 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-white font-medium">{topic.title}</h4>
                  <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <span>{topic.replies} replies</span>
                    <span>{topic.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityHub;
import React from 'react';
import { ArrowDown, Zap, Users, Trophy } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen bg-black relative overflow-hidden flex items-center">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/3 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/2 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Founder Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <Users className="h-4 w-4" />
            <span className="text-sm">Founded by Timon Hazra</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
            Learn Crypto the
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              Smart Way
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto animate-fade-in-up delay-200">
            India's Gen-Z powered crypto learning platform with real-time market data and AI-powered education
          </p>

          {/* Stats */}
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 mb-12 animate-fade-in-up delay-400">
            <div className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-white" />
              <span>AI-Powered Learning</span>
            </div>
            <div className="flex items-center space-x-2">
              <Trophy className="h-5 w-5 text-white" />
              <span>Real-Time Market Data</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-white" />
              <span>Indian Tax Compliant</span>
            </div>
          </div>

          {/* CTA Button */}
          <button className="bg-white text-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-200 transition-all duration-300 hover:shadow-2xl hover:shadow-white/20 hover:scale-105 animate-fade-in-up delay-600">
            Start Learning Now
          </button>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ArrowDown className="h-6 w-6 text-white/70" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
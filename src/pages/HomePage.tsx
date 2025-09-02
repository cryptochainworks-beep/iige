import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import LearningLevels from '../components/LearningLevels';
import QuizSection from '../components/QuizSection';
import LiveMarketData from '../components/LiveMarketData';
import IndianContext from '../components/IndianContext';
import CommunityHub from '../components/CommunityHub';
import BlogSection from '../components/BlogSection';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';
import AIChat from '../components/AIChat';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Header />
      <Hero />
      <LearningLevels />
      <QuizSection />
      <LiveMarketData />
      <IndianContext />
      <CommunityHub />
      <BlogSection />
      <Newsletter />
      <Footer />
      <AIChat />
    </div>
  );
};

export default HomePage;
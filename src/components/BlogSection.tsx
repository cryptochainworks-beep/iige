import React, { useState } from 'react';
import { Calendar, Clock, TrendingUp, ArrowRight } from 'lucide-react';

const BlogSection = () => {
  const [hoveredArticle, setHoveredArticle] = useState<number | null>(null);

  const articles = [
    {
      id: 1,
      title: 'Bitcoin Hits New All-Time High: What This Means for Indian Investors',
      excerpt: 'Analyzing the latest BTC surge and its implications for the Indian crypto market...',
      author: 'Timon Hazra',
      date: '2025-01-15',
      readTime: '5 min read',
      category: 'Market Analysis',
      trending: true
    },
    {
      id: 2,
      title: 'Complete Guide to Crypto Taxation in India 2025',
      excerpt: 'Updated tax rules, TDS implications, and compliance strategies for crypto traders...',
      author: 'Tax Expert',
      date: '2025-01-14',
      readTime: '8 min read',
      category: 'Taxation',
      trending: true
    },
    {
      id: 3,
      title: 'DeFi for Beginners: Understanding Decentralized Finance',
      excerpt: 'Breaking down DeFi concepts in simple terms for Indian crypto enthusiasts...',
      author: 'Crypto Educator',
      date: '2025-01-13',
      readTime: '6 min read',
      category: 'Education',
      trending: false
    },
    {
      id: 4,
      title: 'Solana Ecosystem: Top Projects to Watch in 2025',
      excerpt: 'Exploring the most promising Solana-based projects and their potential...',
      author: 'DeFi Analyst',
      date: '2025-01-12',
      readTime: '7 min read',
      category: 'Altcoins',
      trending: false
    }
  ];

  return (
    <section id="blog" className="py-20 bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Latest Insights & News
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest crypto trends, market analysis, and educational content tailored for Indian investors
          </p>
        </div>

        {/* Featured Article */}
        <div className="bg-black text-white rounded-2xl p-8 md:p-12 mb-16 relative overflow-hidden group cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="h-5 w-5 text-white" />
              <span className="text-sm font-semibold bg-white text-black px-3 py-1 rounded-full">TRENDING</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              {articles[0].title}
            </h3>
            <p className="text-gray-300 text-lg mb-6 max-w-3xl">
              {articles[0].excerpt}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-gray-400">
                <span>{articles[0].author}</span>
                <span>•</span>
                <span>{articles[0].readTime}</span>
              </div>
              <button className="flex items-center space-x-2 text-white hover:text-gray-300 transition-colors duration-200">
                <span>Read More</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.slice(1).map((article, index) => (
            <div
              key={article.id}
              className="border-2 border-black/10 rounded-xl p-6 hover:border-black/30 transition-all duration-300 hover:shadow-xl cursor-pointer group"
              onMouseEnter={() => setHoveredArticle(index)}
              onMouseLeave={() => setHoveredArticle(null)}
            >
              <div className="mb-4">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  {article.category}
                </span>
                {article.trending && (
                  <span className="ml-2 text-xs bg-black text-white px-2 py-1 rounded-full">
                    Trending
                  </span>
                )}
              </div>
              
              <h4 className={`text-xl font-bold mb-3 transition-all duration-300 ${
                hoveredArticle === index ? 'text-black' : 'text-black'
              }`}>
                {article.title}
              </h4>
              
              <p className="text-gray-600 mb-4 line-clamp-3">
                {article.excerpt}
              </p>
              
              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(article.date).toLocaleDateString('en-IN')}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>{article.readTime}</span>
                </div>
              </div>
              
              <button className={`mt-4 flex items-center space-x-2 font-semibold transition-all duration-300 ${
                hoveredArticle === index ? 'text-black' : 'text-gray-700'
              }`}>
                <span>Read Article</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Newsletter CTA */}
        <div className="text-center mt-16">
          <button className="bg-black text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 transition-all duration-300 hover:shadow-2xl hover:scale-105">
            View All Articles
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
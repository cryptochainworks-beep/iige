import React, { useState } from 'react';
import { Mail, Gift, CheckCircle } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-20 bg-white text-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-black text-white rounded-3xl p-8 md:p-12 relative overflow-hidden">
          {/* Background Animation */}
          <div className="absolute inset-0">
            <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-white/5 rounded-full blur-2xl animate-pulse"></div>
            <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-white/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>

          <div className="relative z-10 text-center">
            {!subscribed ? (
              <>
                <div className="bg-white/10 rounded-full p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                  <Mail className="h-10 w-10 text-white" />
                </div>
                
                <h3 className="text-3xl md:text-4xl font-bold mb-4">
                  Get Weekly Crypto Insights
                </h3>
                <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                  Join 15,000+ Indian crypto enthusiasts receiving weekly market analysis, tax updates, and exclusive learning content
                </p>

                {/* Free Guide Offer */}
                <div className="bg-white/10 border border-white/20 rounded-xl p-4 mb-8 inline-block">
                  <div className="flex items-center space-x-2">
                    <Gift className="h-5 w-5 text-white" />
                    <span className="font-semibold">Free Beginner Crypto Guide PDF</span>
                  </div>
                  <p className="text-sm text-gray-400 mt-1">Instant download after signup</p>
                </div>

                <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="flex-1 px-6 py-3 rounded-full bg-white/10 border-2 border-white/20 text-white placeholder-gray-400 focus:border-white focus:outline-none transition-all duration-300"
                      required
                    />
                    <button
                      type="submit"
                      className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition-all duration-300 hover:shadow-lg hover:shadow-white/20 whitespace-nowrap"
                    >
                      Subscribe Free
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-4">
                    No spam, unsubscribe anytime. Educational purpose only.
                  </p>
                </form>
              </>
            ) : (
              <div className="text-center">
                <div className="bg-green-500/20 rounded-full p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                  <CheckCircle className="h-10 w-10 text-green-400" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Welcome to SemiCrypto!</h3>
                <p className="text-gray-300 text-lg mb-6">
                  Check your email for the free Beginner Crypto Guide PDF
                </p>
                <button
                  onClick={() => setSubscribed(false)}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Subscribe another email
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
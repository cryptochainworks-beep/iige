import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Zap, TrendingUp, BookOpen, Shield } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
  category?: string;
}

const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! I'm your AI crypto mentor with extensive knowledge about cryptocurrency, forex, trading, Indian regulations, and blockchain technology. Ask me anything!",
      isBot: true,
      timestamp: new Date(),
      category: 'welcome'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Comprehensive AI knowledge base
  const getAIResponse = (userMessage: string): { text: string; category: string } => {
    const msg = userMessage.toLowerCase();
    
    // Crypto basics
    if (msg.includes('bitcoin') || msg.includes('btc')) {
      return {
        text: "Bitcoin (BTC) is the first cryptocurrency, created by Satoshi Nakamoto in 2009. Current price is around $42,000-$45,000. In India, Bitcoin gains are taxed at 30% with 1% TDS. It's considered digital gold and a store of value. Would you like to know about Bitcoin mining, trading strategies, or tax implications?",
        category: 'crypto'
      };
    }
    
    if (msg.includes('ethereum') || msg.includes('eth')) {
      return {
        text: "Ethereum (ETH) is a blockchain platform for smart contracts and DApps. It transitioned to Proof of Stake in 2022, making it more energy efficient. Current price is around $2,600-$2,800. Ethereum enables DeFi, NFTs, and thousands of applications. In India, ETH trading follows the same 30% tax rule as Bitcoin.",
        category: 'crypto'
      };
    }

    if (msg.includes('solana') || msg.includes('sol')) {
      return {
        text: "Solana (SOL) is a high-performance blockchain known for fast transactions and low fees. It's popular for DeFi and NFTs. Current price is around $95-$105. Solana uses Proof of History consensus mechanism. Many Indian traders prefer SOL for its speed and growing ecosystem.",
        category: 'crypto'
      };
    }

    // Trading
    if (msg.includes('trading') || msg.includes('trade')) {
      return {
        text: "Crypto trading in India: Use registered exchanges like WazirX, CoinDCX, or ZebPay. Key strategies: 1) Dollar Cost Averaging (DCA) 2) Technical Analysis 3) Risk Management. Remember: 30% tax on profits, 1% TDS above ₹10,000. Start with small amounts and never invest more than you can afford to lose.",
        category: 'trading'
      };
    }

    if (msg.includes('technical analysis') || msg.includes('charts')) {
      return {
        text: "Technical Analysis basics: 1) Support/Resistance levels 2) Moving Averages (MA) 3) RSI (Relative Strength Index) 4) MACD 5) Candlestick patterns. For Indian traders, combine TA with fundamental analysis and always consider tax implications. Start with simple indicators before moving to complex strategies.",
        category: 'trading'
      };
    }

    // Indian regulations
    if (msg.includes('tax') || msg.includes('taxation') || msg.includes('india')) {
      return {
        text: "Crypto taxation in India (2025): 30% tax on profits, 1% TDS on transactions above ₹10,000, no set-off of losses against other income. Keep detailed records of all transactions. Gifts above ₹50,000 are taxable. Use Indian exchanges for easier compliance. Consult a CA for complex situations.",
        category: 'tax'
      };
    }

    if (msg.includes('rbi') || msg.includes('legal') || msg.includes('regulation')) {
      return {
        text: "Indian crypto regulations: RBI doesn't ban crypto but has concerns. SEBI may regulate crypto as securities. Use only registered Indian exchanges. Maintain KYC compliance. The government is working on comprehensive crypto regulations. Stay updated with official announcements and use only legitimate platforms.",
        category: 'legal'
      };
    }

    // DeFi and advanced topics
    if (msg.includes('defi') || msg.includes('decentralized finance')) {
      return {
        text: "DeFi (Decentralized Finance) eliminates intermediaries using smart contracts. Key concepts: 1) Liquidity Pools 2) Yield Farming 3) Lending/Borrowing 4) DEXs (Uniswap, SushiSwap) 5) Governance tokens. Risks: Impermanent loss, smart contract bugs, regulatory uncertainty. Start with small amounts and understand the protocols.",
        category: 'defi'
      };
    }

    if (msg.includes('nft') || msg.includes('non-fungible')) {
      return {
        text: "NFTs (Non-Fungible Tokens) are unique digital assets on blockchain. Popular for art, gaming, and collectibles. In India, NFT sales are taxed at 30%. Platforms: OpenSea, Rarible, Foundation. Risks: Market volatility, copyright issues, environmental concerns. Research the project and creator before buying.",
        category: 'nft'
      };
    }

    // Forex
    if (msg.includes('forex') || msg.includes('currency')) {
      return {
        text: "Forex trading involves currency pairs like USD/INR, EUR/USD. Major sessions: London, New York, Tokyo, Sydney. Key factors: Interest rates, economic indicators, geopolitical events. In India, forex trading is regulated by SEBI. Use authorized dealers only. Popular pairs for Indians: USD/INR, EUR/INR, GBP/INR.",
        category: 'forex'
      };
    }

    // Wallets and security
    if (msg.includes('wallet') || msg.includes('security')) {
      return {
        text: "Crypto wallet security: 1) Hardware wallets (Ledger, Trezor) for large amounts 2) Software wallets (MetaMask, Trust Wallet) for daily use 3) Never share private keys 4) Use 2FA 5) Backup seed phrases securely. In India, avoid keeping large amounts on exchanges due to regulatory uncertainty.",
        category: 'security'
      };
    }

    // Staking and earning
    if (msg.includes('staking') || msg.includes('earning') || msg.includes('passive income')) {
      return {
        text: "Crypto staking and earning: 1) Proof of Stake rewards (ETH, ADA, SOL) 2) DeFi yield farming 3) Lending platforms 4) Liquidity provision. In India, staking rewards are taxable as income. Popular staking coins: Ethereum 2.0 (~4-6% APY), Cardano (~4-5%), Solana (~6-8%). Always consider tax implications.",
        category: 'staking'
      };
    }

    // Altcoins
    if (msg.includes('altcoin') || msg.includes('alternative')) {
      return {
        text: "Altcoins (alternative cryptocurrencies): Categories include 1) Smart contract platforms (ETH, SOL, ADA) 2) DeFi tokens (UNI, AAVE, COMP) 3) Meme coins (DOGE, SHIB) 4) Utility tokens. Research fundamentals, team, use case, and tokenomics. Diversify but don't over-diversify. Many altcoins are highly volatile.",
        category: 'altcoins'
      };
    }

    // Blockchain technology
    if (msg.includes('blockchain') || msg.includes('technology')) {
      return {
        text: "Blockchain technology: Distributed ledger with cryptographic security. Key features: 1) Immutability 2) Transparency 3) Decentralization 4) Consensus mechanisms (PoW, PoS). Applications beyond crypto: Supply chain, healthcare, voting, identity verification. India is exploring blockchain for various government initiatives.",
        category: 'technology'
      };
    }

    // Mining
    if (msg.includes('mining') || msg.includes('miner')) {
      return {
        text: "Crypto mining: Process of validating transactions and creating new blocks. Bitcoin uses Proof of Work (energy-intensive). Ethereum moved to Proof of Stake. In India, mining income is taxable as business income. Consider electricity costs, hardware investment, and regulatory compliance before starting mining operations.",
        category: 'mining'
      };
    }

    // Investment advice
    if (msg.includes('invest') || msg.includes('portfolio') || msg.includes('strategy')) {
      return {
        text: "Crypto investment strategy: 1) Only invest what you can afford to lose 2) Diversify across different cryptocurrencies 3) Use Dollar Cost Averaging (DCA) 4) Set clear goals and risk tolerance 5) Stay updated with regulations. For Indians: Use registered exchanges, maintain tax records, consider rupee-cost averaging.",
        category: 'investment'
      };
    }

    // Market analysis
    if (msg.includes('market') || msg.includes('price') || msg.includes('analysis')) {
      return {
        text: "Market analysis combines technical and fundamental analysis. Technical: Charts, indicators, patterns. Fundamental: Technology, adoption, team, partnerships. Market cycles: Accumulation → Markup → Distribution → Markdown. For Indian markets, also consider regulatory news and rupee strength against USD.",
        category: 'analysis'
      };
    }

    // Default comprehensive response
    return {
      text: "I can help you with: 🔸 Cryptocurrency basics (Bitcoin, Ethereum, Altcoins) 🔸 Trading strategies and technical analysis 🔸 Indian crypto taxation and regulations 🔸 DeFi, NFTs, and blockchain technology 🔸 Forex trading and currency markets 🔸 Wallet security and best practices 🔸 Investment strategies and portfolio management. What specific topic would you like to explore?",
      category: 'general'
    };
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: message,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setMessage('');
    setIsTyping(true);

    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    // Generate AI response
    const aiResponse = getAIResponse(message);
    const botMessage: Message = {
      id: messages.length + 2,
      text: aiResponse.text,
      isBot: true,
      timestamp: new Date(),
      category: aiResponse.category
    };

    setMessages(prev => [...prev, botMessage]);
    setIsTyping(false);
  };

  const getCategoryIcon = (category?: string) => {
    switch (category) {
      case 'crypto': return <TrendingUp className="h-4 w-4" />;
      case 'trading': return <Zap className="h-4 w-4" />;
      case 'education': return <BookOpen className="h-4 w-4" />;
      case 'security': return <Shield className="h-4 w-4" />;
      default: return <Bot className="h-4 w-4" />;
    }
  };

  const quickQuestions = [
    "How to start crypto trading in India?",
    "What are crypto taxes in India?",
    "Best crypto exchanges for beginners?",
    "How to secure my crypto wallet?",
    "What is DeFi and how does it work?",
    "Bitcoin vs Ethereum - which is better?"
  ];

  return (
    <>
      {/* Chat Bubble */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-black text-white rounded-full w-16 h-16 flex items-center justify-center shadow-2xl hover:shadow-black/30 transition-all duration-300 hover:scale-110 z-50 border-2 border-white/20 hover:border-white/40"
        >
          <MessageCircle className="h-6 w-6" />
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 bg-white border-2 border-black/20 rounded-2xl shadow-2xl w-96 h-[600px] flex flex-col z-50">
          {/* Chat Header */}
          <div className="bg-black text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Bot className="h-6 w-6" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <span className="font-semibold">AI Crypto Expert</span>
                <div className="text-xs text-gray-400">Powered by Advanced AI</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-300 transition-colors duration-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="p-4 border-b border-black/10">
              <p className="text-xs text-gray-500 mb-3">Quick questions:</p>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.slice(0, 3).map((question, index) => (
                  <button
                    key={index}
                    onClick={() => setMessage(question)}
                    className="text-xs bg-black/5 hover:bg-black/10 text-black px-3 py-1 rounded-full transition-all duration-200"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`max-w-[85%] ${msg.isBot ? 'flex items-start space-x-2' : ''}`}>
                  {msg.isBot && (
                    <div className="bg-black/10 rounded-full p-1 mt-1 flex-shrink-0">
                      {getCategoryIcon(msg.category)}
                    </div>
                  )}
                  <div
                    className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.isBot
                        ? 'bg-black/5 text-black border border-black/10'
                        : 'bg-black text-white'
                    }`}
                  >
                    {msg.text}
                    <div className={`text-xs mt-2 ${msg.isBot ? 'text-gray-500' : 'text-gray-300'}`}>
                      {msg.timestamp.toLocaleTimeString('en-IN', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2">
                  <div className="bg-black/10 rounded-full p-1 mt-1">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="bg-black/5 text-black px-4 py-3 rounded-2xl border border-black/10">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-black/10">
            <div className="flex space-x-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask about crypto, trading, taxes, DeFi..."
                className="flex-1 px-4 py-3 border border-black/20 rounded-full focus:border-black focus:outline-none text-sm resize-none"
                disabled={isTyping}
              />
              <button
                type="submit"
                disabled={isTyping || !message.trim()}
                className="bg-black text-white rounded-full p-3 hover:bg-gray-800 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {quickQuestions.slice(3, 6).map((question, index) => (
                <button
                  key={index}
                  onClick={() => setMessage(question)}
                  className="text-xs bg-black/5 hover:bg-black/10 text-black px-3 py-1 rounded-full transition-all duration-200"
                  type="button"
                >
                  {question}
                </button>
              ))}
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default AIChat;
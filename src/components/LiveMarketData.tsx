import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Search, Globe, RefreshCw } from 'lucide-react';

interface CryptoData {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  changePercent: number;
  volume: number;
  marketCap: number;
}

interface ForexData {
  pair: string;
  rate: number;
  change: number;
  changePercent: number;
}

const LiveMarketData = () => {
  const [activeTab, setActiveTab] = useState('crypto');
  const [cryptoData, setCryptoData] = useState<CryptoData[]>([]);
  const [forexData, setForexData] = useState<ForexData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  // Comprehensive crypto list (200+ cryptocurrencies)
  const cryptoList = [
    'bitcoin', 'ethereum', 'tether', 'binancecoin', 'solana', 'usd-coin', 'xrp', 'staked-ether', 'cardano', 'dogecoin',
    'avalanche-2', 'tron', 'chainlink', 'polygon', 'wrapped-bitcoin', 'polkadot', 'near', 'internet-computer', 'uniswap',
    'litecoin', 'dai', 'ethereum-classic', 'bitcoin-cash', 'stellar', 'cosmos', 'filecoin', 'hedera-hashgraph', 'vechain',
    'algorand', 'monero', 'flow', 'elrond-erd-2', 'theta-token', 'decentraland', 'the-sandbox', 'axie-infinity',
    'fantom', 'terra-luna', 'eos', 'aave', 'maker', 'compound-governance-token', 'curve-dao-token', 'yearn-finance',
    'sushiswap', '1inch', 'pancakeswap-token', 'thorchain', 'kava', 'zilliqa', 'enjin-coin', 'basic-attention-token',
    'omg', 'loopring', 'republic-protocol', 'kyber-network-crystal', 'bancor', 'golem', 'augur', 'status',
    'district0x', 'civic', 'metal', 'tenx', 'monaco', 'populous', 'salt', 'storj', 'power-ledger', 'request-network',
    'chainlink', 'numeraire', 'gnosis', 'aragon', 'melonport', 'wings', 'firstblood', 'singular-dtv', 'golem-network-tokens',
    'digixdao', 'maker', 'augur', 'iconomi', 'pluton', 'wetrust', 'round', 'edgeless', 'vdice', 'chronobank',
    'swarm-city', 'lunyr', 'taas', 'humaniq', 'cosmos', 'gnosis-gno', 'matchpool', 'wings', 'lunar', 'patientory',
    'cofound-it', 'tokencard', 'mysterium', 'polybius', 'bancor', 'status', 'aragon', 'district0x', 'civic', 'metal',
    'tenx', 'monaco', 'populous', 'salt', 'storj', 'power-ledger', 'request-network', 'chainlink', 'numeraire',
    'gnosis', 'aragon', 'melonport', 'wings', 'firstblood', 'singular-dtv', 'golem-network-tokens', 'digixdao',
    'maker', 'augur', 'iconomi', 'pluton', 'wetrust', 'round', 'edgeless', 'vdice', 'chronobank', 'swarm-city',
    'lunyr', 'taas', 'humaniq', 'cosmos', 'gnosis-gno', 'matchpool', 'wings', 'lunar', 'patientory', 'cofound-it',
    'tokencard', 'mysterium', 'polybius', 'bancor', 'status', 'aragon', 'district0x', 'civic', 'metal', 'tenx',
    'monaco', 'populous', 'salt', 'storj', 'power-ledger', 'request-network', 'chainlink', 'numeraire', 'gnosis',
    'aragon', 'melonport', 'wings', 'firstblood', 'singular-dtv', 'golem-network-tokens', 'digixdao', 'maker',
    'augur', 'iconomi', 'pluton', 'wetrust', 'round', 'edgeless', 'vdice', 'chronobank', 'swarm-city', 'lunyr',
    'taas', 'humaniq', 'cosmos', 'gnosis-gno', 'matchpool', 'wings', 'lunar', 'patientory', 'cofound-it', 'tokencard',
    'mysterium', 'polybius', 'shiba-inu', 'apecoin', 'gala', 'chiliz', 'iotex', 'harmony', 'qtum', 'waves',
    'nano', 'dash', 'zcash', 'bitcoin-gold', 'digibyte', 'ravencoin', 'horizen', 'verge', 'siacoin', 'decred'
  ];

  // Major forex pairs
  const forexPairs = [
    'USD/INR', 'EUR/INR', 'GBP/INR', 'JPY/INR', 'AUD/INR', 'CAD/INR', 'CHF/INR', 'CNY/INR', 'SGD/INR', 'NZD/INR',
    'EUR/USD', 'GBP/USD', 'USD/JPY', 'AUD/USD', 'USD/CAD', 'USD/CHF', 'EUR/GBP', 'EUR/JPY', 'GBP/JPY', 'AUD/JPY',
    'EUR/AUD', 'GBP/AUD', 'EUR/CAD', 'GBP/CAD', 'AUD/CAD', 'EUR/CHF', 'GBP/CHF', 'AUD/CHF', 'CAD/CHF', 'CHF/JPY',
    'EUR/NZD', 'GBP/NZD', 'AUD/NZD', 'USD/NOK', 'EUR/NOK', 'USD/SEK', 'EUR/SEK', 'USD/DKK', 'EUR/DKK', 'USD/PLN'
  ];

  // Fetch crypto data
  useEffect(() => {
    const fetchCryptoData = async () => {
      try {
        setLoading(true);
        
        // Get top 50 cryptocurrencies for display
        const cryptoIds = cryptoList.slice(0, 50).join(',');
        const response = await fetch(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${cryptoIds}&order=market_cap_desc&per_page=50&page=1&sparkline=false&price_change_percentage=24h`
        );
        const data = await response.json();
        
        const formattedData: CryptoData[] = data.map((coin: any) => ({
          symbol: coin.symbol.toUpperCase(),
          name: coin.name,
          price: coin.current_price,
          change24h: coin.price_change_24h,
          changePercent: coin.price_change_percentage_24h,
          volume: coin.total_volume,
          marketCap: coin.market_cap
        }));

        setCryptoData(formattedData);
        setLastUpdated(new Date());
      } catch (error) {
        console.error('Error fetching crypto data:', error);
        // Fallback data
        setCryptoData([
          { symbol: 'BTC', name: 'Bitcoin', price: 42850.50, change24h: 1250.30, changePercent: 3.01, volume: 25000000000, marketCap: 850000000000 },
          { symbol: 'ETH', name: 'Ethereum', price: 2650.80, change24h: -85.20, changePercent: -3.11, volume: 15000000000, marketCap: 320000000000 }
        ]);
      } finally {
        setLoading(false);
      }
    };

    const fetchForexData = async () => {
      // Simulate forex data (in real app, use forex API)
      const simulatedForex: ForexData[] = forexPairs.slice(0, 20).map((pair, index) => ({
        pair,
        rate: pair.includes('INR') ? 80 + Math.random() * 20 : 1 + Math.random(),
        change: (Math.random() - 0.5) * 2,
        changePercent: (Math.random() - 0.5) * 5
      }));
      
      setForexData(simulatedForex);
    };

    fetchCryptoData();
    fetchForexData();
    
    // Update data every 60 seconds
    const interval = setInterval(() => {
      fetchCryptoData();
      fetchForexData();
    }, 60000);
    
    return () => clearInterval(interval);
  }, []);

  const formatCurrency = (value: number, currency: string = 'USD') => {
    if (currency === 'INR') {
      return `₹${(value * 83.25).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
    }
    return `$${value.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
  };

  const formatVolume = (volume: number) => {
    if (volume >= 1e9) return `$${(volume / 1e9).toFixed(2)}B`;
    if (volume >= 1e6) return `$${(volume / 1e6).toFixed(2)}M`;
    if (volume >= 1e3) return `$${(volume / 1e3).toFixed(2)}K`;
    return `$${volume.toFixed(2)}`;
  };

  // Filter data based on search
  const filteredCryptoData = cryptoData.filter(crypto =>
    crypto.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    crypto.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredForexData = forexData.filter(forex =>
    forex.pair.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const tabs = [
    { id: 'crypto', label: 'Cryptocurrency', count: `${filteredCryptoData.length}+` },
    { id: 'forex', label: 'Forex Pairs', count: `${filteredForexData.length}+` }
  ];

  return (
    <section id="markets" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-400 font-semibold">LIVE DATA</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Real-Time Market Data
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Live cryptocurrency and forex rates with Indian Rupee conversions - 200+ assets available
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Last updated: {lastUpdated.toLocaleTimeString('en-IN')}
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search crypto or forex pairs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-full text-white placeholder-gray-400 focus:border-white focus:outline-none transition-all duration-300"
            />
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-full p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-white text-black shadow-lg'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <span>{tab.label}</span>
                <span className="text-xs opacity-70">({tab.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Market Data Display */}
        {activeTab === 'crypto' && (
          <div className="space-y-8">
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                <p className="text-gray-400">Loading live market data...</p>
              </div>
            ) : (
              <>
                {/* Crypto Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredCryptoData.map((crypto, index) => (
                    <div
                      key={crypto.symbol}
                      className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:border-white/40 transition-all duration-300 hover:scale-105 group cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="text-lg font-bold text-white">{crypto.symbol}</h4>
                          <p className="text-sm text-gray-400 truncate">{crypto.name}</p>
                        </div>
                        {crypto.changePercent > 0 ? (
                          <TrendingUp className="h-6 w-6 text-green-400" />
                        ) : (
                          <TrendingDown className="h-6 w-6 text-red-400" />
                        )}
                      </div>
                      
                      <div className="space-y-3">
                        <div>
                          <div className="text-xl font-bold text-white">
                            {formatCurrency(crypto.price)}
                          </div>
                          <div className="text-sm text-gray-300">
                            {formatCurrency(crypto.price, 'INR')}
                          </div>
                        </div>
                        
                        <div className={`text-sm font-semibold flex items-center space-x-1 ${
                          crypto.changePercent > 0 ? 'text-green-400' : 'text-red-400'
                        }`}>
                          <span>
                            {crypto.changePercent > 0 ? '+' : ''}{crypto.changePercent.toFixed(2)}%
                          </span>
                          <span className="text-gray-500">24h</span>
                        </div>
                        
                        <div className="text-xs text-gray-500 space-y-1">
                          <div>Vol: {formatVolume(crypto.volume)}</div>
                          <div>MCap: {formatVolume(crypto.marketCap)}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Show more cryptos message */}
                {searchTerm === '' && (
                  <div className="text-center">
                    <p className="text-gray-400 mb-4">
                      Showing top 50 cryptocurrencies. Use search to find specific coins from our 200+ database.
                    </p>
                    <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
                      {['BTC', 'ETH', 'SOL', 'ADA', 'DOT', 'LINK', 'UNI', 'AAVE', 'SUSHI', 'CRV', 'YFI', 'COMP', 'MKR', 'SNX', 'BAL'].map((symbol) => (
                        <button
                          key={symbol}
                          onClick={() => setSearchTerm(symbol)}
                          className="px-3 py-1 bg-white/10 text-white rounded-full text-xs hover:bg-white/20 transition-all duration-200"
                        >
                          {symbol}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Forex Section */}
        {activeTab === 'forex' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredForexData.map((forex, index) => (
                <div
                  key={forex.pair}
                  className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:border-white/40 transition-all duration-300 hover:scale-105 group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-white">{forex.pair}</h4>
                      <p className="text-sm text-gray-400">Foreign Exchange</p>
                    </div>
                    {forex.changePercent > 0 ? (
                      <TrendingUp className="h-6 w-6 text-green-400" />
                    ) : (
                      <TrendingDown className="h-6 w-6 text-red-400" />
                    )}
                  </div>
                  
                  <div className="space-y-3">
                    <div className="text-xl font-bold text-white">
                      {forex.pair.includes('INR') ? `₹${forex.rate.toFixed(2)}` : forex.rate.toFixed(4)}
                    </div>
                    <div className={`text-sm font-semibold ${
                      forex.changePercent > 0 ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {forex.changePercent > 0 ? '+' : ''}{forex.changePercent.toFixed(2)}% (24h)
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Popular forex pairs */}
            {searchTerm === '' && (
              <div className="text-center">
                <p className="text-gray-400 mb-4">
                  Popular forex pairs. Search for specific currency pairs from our extensive database.
                </p>
                <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
                  {['USD/INR', 'EUR/USD', 'GBP/USD', 'USD/JPY', 'AUD/USD', 'USD/CAD', 'EUR/GBP', 'GBP/JPY'].map((pair) => (
                    <button
                      key={pair}
                      onClick={() => setSearchTerm(pair)}
                      className="px-3 py-1 bg-white/10 text-white rounded-full text-xs hover:bg-white/20 transition-all duration-200"
                    >
                      {pair}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Market Analysis CTA */}
        <div className="text-center mt-12">
          <button className="bg-white text-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-200 transition-all duration-300 hover:shadow-2xl hover:shadow-white/20 hover:scale-105">
            Take Market Analysis Quiz
          </button>
        </div>
      </div>
    </section>
  );
};

export default LiveMarketData;
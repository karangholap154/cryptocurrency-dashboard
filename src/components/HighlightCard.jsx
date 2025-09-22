import React from 'react';
import { TrendingUp, TrendingDown, Volume2, Flame } from 'lucide-react';
import { CoinAdapter } from '../adapters/coinAdapter';

const getIcon = (type) => {
  switch (type) {
    case 'gainer':
      return <TrendingUp className="w-5 h-5 text-green-400" />;
    case 'loser':
      return <TrendingDown className="w-5 h-5 text-red-400" />;
    case 'volume':
      return <Volume2 className="w-5 h-5 text-blue-400" />;
    case 'trending':
      return <Flame className="w-5 h-5 text-orange-400" />;
    default:
      return <TrendingUp className="w-5 h-5 text-purple-400" />;
  }
};

export const HighlightCard = ({ highlight, onCoinClick }) => {
  const isTrendingCoin = (coin) => {
    return 'coin_id' in coin;
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 hover:border-slate-600/50 transition-all duration-300">
      <div className="flex items-center gap-3 mb-6">
        {getIcon(highlight.type)}
        <h3 className="text-lg font-semibold text-white">{highlight.title}</h3>
      </div>
      
      <div className="space-y-4">
        {highlight.coins.map((coin, index) => {
          const isRegularCoin = !isTrendingCoin(coin);
          const coinId = isRegularCoin ? coin.id : coin.id;
          const coinName = isRegularCoin ? coin.name : coin.name;
          const coinSymbol = isRegularCoin ? coin.symbol : coin.symbol;
          const coinImage = isRegularCoin ? coin.image : coin.large;
          
          return (
            <div
              key={coinId}
              onClick={() => onCoinClick(coinId)}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 cursor-pointer transition-all duration-200 group"
            >
              <div className="flex items-center gap-3">
                <span className="text-slate-500 text-sm font-medium w-4">
                  {index + 1}
                </span>
                <img 
                  src={coinImage} 
                  alt={coinName}
                  className="w-8 h-8 rounded-full"
                  onError={(e) => {
                    const target = e.target;
                    target.src = `https://via.placeholder.com/32/6366f1/ffffff?text=${coinSymbol.charAt(0)}`;
                  }}
                />
                <div>
                  <p className="font-medium text-white group-hover:text-purple-300 transition-colors">
                    {coinName}
                  </p>
                  <p className="text-sm text-slate-400 uppercase">
                    {coinSymbol}
                  </p>
                </div>
              </div>
              
              <div className="text-right">
                {isRegularCoin ? (
                  <>
                    <p className="font-semibold text-white">
                      {CoinAdapter.formatPrice(coin.current_price)}
                    </p>
                    <p className={`text-sm font-medium ${CoinAdapter.getChangeColorClass(coin.price_change_percentage_24h)}`}>
                      {CoinAdapter.formatPercentage(coin.price_change_percentage_24h)}
                    </p>
                  </>
                ) : (
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-slate-400">Rank</span>
                    <span className="text-sm font-semibold text-white">
                      #{coin.market_cap_rank}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
import React from 'react';
import { X, ExternalLink, TrendingUp, TrendingDown } from 'lucide-react';
import { CoinAdapter } from '../adapters/coinAdapter';

export const CoinModal = ({ coin, isOpen, onClose, loading }) => {
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-auto border border-slate-700">
        <div className="sticky top-0 bg-slate-800 border-b border-slate-700 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            {loading ? 'Loading...' : coin?.name || 'Coin Details'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {loading ? (
          <div className="p-6">
            <div className="animate-pulse space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-slate-700 rounded-full" />
                <div className="space-y-2">
                  <div className="h-6 bg-slate-700 rounded w-32" />
                  <div className="h-4 bg-slate-700 rounded w-20" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="space-y-2">
                    <div className="h-4 bg-slate-700 rounded w-24" />
                    <div className="h-6 bg-slate-700 rounded w-32" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : coin ? (
          <div className="p-6 space-y-8">
            {/* Header */}
            <div className="flex items-start gap-6">
              <img 
                src={coin.image} 
                alt={coin.name}
                className="w-16 h-16 rounded-full"
                onError={(e) => {
                  const target = e.target;
                  target.src = `https://via.placeholder.com/64/6366f1/ffffff?text=${coin.symbol.charAt(0)}`;
                }}
              />
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-2xl font-bold text-white">{coin.name}</h3>
                  <span className="px-3 py-1 bg-slate-700 rounded-full text-sm text-slate-300 uppercase">
                    {coin.symbol}
                  </span>
                  <span className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm">
                    Rank #{coin.market_cap_rank}
                  </span>
                </div>
                {coin.categories && coin.categories.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {coin.categories.slice(0, 3).map((category) => (
                      <span 
                        key={category}
                        className="px-2 py-1 bg-slate-600/50 text-slate-300 rounded text-xs"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Price Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-slate-700/30 rounded-xl p-4">
                <p className="text-slate-400 text-sm mb-1">Current Price</p>
                <p className="text-2xl font-bold text-white">
                  {CoinAdapter.formatPrice(coin.market_data?.current_price?.usd || coin.current_price)}
                </p>
                <p className={`text-sm font-medium ${CoinAdapter.getChangeColorClass(coin.market_data?.price_change_percentage_24h || coin.price_change_percentage_24h)}`}>
                  {CoinAdapter.formatPercentage(coin.market_data?.price_change_percentage_24h || coin.price_change_percentage_24h)} (24h)
                </p>
              </div>

              <div className="bg-slate-700/30 rounded-xl p-4">
                <p className="text-slate-400 text-sm mb-1">Market Cap</p>
                <p className="text-xl font-semibold text-white">
                  {CoinAdapter.formatMarketCap(coin.market_data?.market_cap?.usd || coin.market_cap)}
                </p>
                <p className={`text-sm font-medium ${CoinAdapter.getChangeColorClass(coin.market_data?.market_cap_change_percentage_24h || coin.market_cap_change_percentage_24h || 0)}`}>
                  {CoinAdapter.formatPercentage(coin.market_data?.market_cap_change_percentage_24h || coin.market_cap_change_percentage_24h || 0)} (24h)
                </p>
              </div>

              <div className="bg-slate-700/30 rounded-xl p-4">
                <p className="text-slate-400 text-sm mb-1">24h Volume</p>
                <p className="text-xl font-semibold text-white">
                  {CoinAdapter.formatVolume(coin.market_data?.total_volume?.usd || coin.total_volume)}
                </p>
              </div>

              <div className="bg-slate-700/30 rounded-xl p-4">
                <p className="text-slate-400 text-sm mb-1">24h High / Low</p>
                <div className="space-y-1">
                  <p className="text-white flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    {CoinAdapter.formatPrice(coin.market_data?.high_24h?.usd || coin.high_24h)}
                  </p>
                  <p className="text-white flex items-center gap-2">
                    <TrendingDown className="w-4 h-4 text-red-400" />
                    {CoinAdapter.formatPrice(coin.market_data?.low_24h?.usd || coin.low_24h)}
                  </p>
                </div>
              </div>

              <div className="bg-slate-700/30 rounded-xl p-4">
                <p className="text-slate-400 text-sm mb-1">All Time High</p>
                <p className="text-white font-semibold">
                  {CoinAdapter.formatPrice(coin.market_data?.ath?.usd || coin.ath)}
                </p>
                <p className={`text-sm font-medium ${CoinAdapter.getChangeColorClass(coin.market_data?.ath_change_percentage?.usd || coin.ath_change_percentage)}`}>
                  {CoinAdapter.formatPercentage(coin.market_data?.ath_change_percentage?.usd || coin.ath_change_percentage)}
                </p>
              </div>

              <div className="bg-slate-700/30 rounded-xl p-4">
                <p className="text-slate-400 text-sm mb-1">Circulating Supply</p>
                <p className="text-white font-semibold">
                  {(coin.market_data?.circulating_supply || coin.circulating_supply)?.toLocaleString()} {coin.symbol?.toUpperCase()}
                </p>
                {(coin.market_data?.max_supply || coin.max_supply) && (
                  <p className="text-sm text-slate-400">
                    Max: {(coin.market_data?.max_supply || coin.max_supply).toLocaleString()}
                  </p>
                )}
              </div>
            </div>

            {/* Links */}
            {coin.links?.homepage?.[0] && (
              <div className="bg-slate-700/30 rounded-xl p-4">
                <p className="text-slate-400 text-sm mb-3">Links</p>
                <div className="flex flex-wrap gap-3">
                  {coin.links.homepage[0] && (
                    <a
                      href={coin.links.homepage[0]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Website
                    </a>
                  )}
                  {coin.links.twitter_screen_name && (
                    <a
                      href={`https://twitter.com/${coin.links.twitter_screen_name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Twitter
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Description */}
            {coin.description?.en && (
              <div className="bg-slate-700/30 rounded-xl p-4">
                <p className="text-slate-400 text-sm mb-3">About {coin.name}</p>
                <div 
                  className="text-slate-300 text-sm leading-relaxed prose prose-slate max-w-none"
                  dangerouslySetInnerHTML={{ 
                    __html: coin.description.en.split('.')[0] + '.' 
                  }} 
                />
              </div>
            )}
          </div>
        ) : (
          <div className="p-6">
            <p className="text-slate-400 text-center">Failed to load coin details.</p>
          </div>
        )}
      </div>
    </div>
  );
};
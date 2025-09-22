import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { CoinAdapter } from '../adapters/coinAdapter';

export const CoinsTable = ({ coins, onCoinClick, loading }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'desc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const sortedCoins = useMemo(() => {
    if (!sortConfig.key) return coins;

    return [...coins].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (aValue === null || aValue === undefined) return 1;
      if (bValue === null || bValue === undefined) return -1;

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [coins, sortConfig]);

  const paginatedCoins = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedCoins.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedCoins, currentPage]);

  const totalPages = Math.ceil(sortedCoins.length / itemsPerPage);

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
    setCurrentPage(1);
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return <ChevronUp className="w-4 h-4 text-slate-400" />;
    }
    return sortConfig.direction === 'asc' 
      ? <ChevronUp className="w-4 h-4 text-purple-400" />
      : <ChevronDown className="w-4 h-4 text-purple-400" />;
  };

  if (loading) {
    return (
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
        <div className="animate-pulse p-6">
          <div className="space-y-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="h-16 bg-slate-700/50 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-700/30 border-b border-slate-700/50">
            <tr>
              <th className="px-6 py-4 text-left">
                <button
                  onClick={() => handleSort('market_cap_rank')}
                  className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-medium"
                >
                  Rank
                  {getSortIcon('market_cap_rank')}
                </button>
              </th>
              <th className="px-6 py-4 text-left">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-medium"
                >
                  Coin
                  {getSortIcon('name')}
                </button>
              </th>
              <th className="px-6 py-4 text-right">
                <button
                  onClick={() => handleSort('current_price')}
                  className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-medium ml-auto"
                >
                  Price
                  {getSortIcon('current_price')}
                </button>
              </th>
              <th className="px-6 py-4 text-right">
                <button
                  onClick={() => handleSort('price_change_percentage_24h')}
                  className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-medium ml-auto"
                >
                  24h Change
                  {getSortIcon('price_change_percentage_24h')}
                </button>
              </th>
              <th className="px-6 py-4 text-right">
                <button
                  onClick={() => handleSort('market_cap')}
                  className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-medium ml-auto"
                >
                  Market Cap
                  {getSortIcon('market_cap')}
                </button>
              </th>
              <th className="px-6 py-4 text-right">
                <button
                  onClick={() => handleSort('total_volume')}
                  className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-medium ml-auto"
                >
                  Volume (24h)
                  {getSortIcon('total_volume')}
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedCoins.map((coin, index) => (
              <tr
                key={coin.id}
                onClick={() => onCoinClick(coin.id)}
                className="border-b border-slate-700/30 hover:bg-slate-700/20 cursor-pointer transition-all duration-200 group"
              >
                <td className="px-6 py-4">
                  <span className="text-slate-400 font-medium">
                    {coin.market_cap_rank || ((currentPage - 1) * itemsPerPage + index + 1)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={coin.image}
                      alt={coin.name}
                      className="w-10 h-10 rounded-full"
                      onError={(e) => {
                        const target = e.target;
                        target.src = `https://via.placeholder.com/40/6366f1/ffffff?text=${coin.symbol.charAt(0)}`;
                      }}
                    />
                    <div>
                      <p className="font-semibold text-white group-hover:text-purple-300 transition-colors">
                        {coin.name}
                      </p>
                      <p className="text-sm text-slate-400 uppercase">
                        {coin.symbol}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="font-semibold text-white">
                    {CoinAdapter.formatPrice(coin.current_price)}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="text-right">
                    <span className={`font-semibold ${CoinAdapter.getChangeColorClass(coin.price_change_percentage_24h)}`}>
                      {CoinAdapter.formatPercentage(coin.price_change_percentage_24h)}
                    </span>
                    <p className={`text-sm ${CoinAdapter.getChangeColorClass(coin.price_change_24h)}`}>
                      {coin.price_change_24h >= 0 ? '+' : ''}{CoinAdapter.formatPrice(coin.price_change_24h)}
                    </p>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="font-semibold text-white">
                    {CoinAdapter.formatMarketCap(coin.market_cap)}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="font-semibold text-white">
                    {CoinAdapter.formatVolume(coin.total_volume)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-slate-700/30 flex items-center justify-between">
          <p className="text-sm text-slate-400">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, sortedCoins.length)} of {sortedCoins.length} results
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 text-slate-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-3 py-1 text-sm font-medium transition-colors rounded ${
                      currentPage === pageNum
                        ? 'bg-purple-600 text-white'
                        : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 text-slate-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
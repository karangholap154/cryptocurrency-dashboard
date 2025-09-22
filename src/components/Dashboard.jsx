import React, { useState, useEffect } from 'react';
import { Coins, RefreshCw } from 'lucide-react';
import { useApi, useDebounce } from '../hooks/useApi';
import { apiService } from '../services/api';
import { CoinAdapter } from '../adapters/coinAdapter';
import { HighlightCard } from './HighlightCard';
import { CoinsTable } from './CoinsTable';
import { CoinModal } from './CoinModal';
import { SearchInput } from './SearchInput';
import { CardSkeleton, TableSkeleton } from './LoadingSkeleton';
import { ErrorState } from './ErrorState';
import { EmptyState } from './EmptyState';

export const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredCoins, setFilteredCoins] = useState([]);
  const [selectedCoinId, setSelectedCoinId] = useState(null);
  const [highlights, setHighlights] = useState([]);
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  // API calls
  const { 
    data: coins, 
    loading: coinsLoading, 
    error: coinsError, 
    refetch: refetchCoins 
  } = useApi(() => apiService.getCoins(1, 100), []);

  const { 
    data: trendingData, 
    loading: trendingLoading, 
    error: trendingError, 
    refetch: refetchTrending 
  } = useApi(() => apiService.getTrendingCoins(), []);

  const { 
    data: coinDetail, 
    loading: coinDetailLoading,
    error: coinDetailError,
    refetch: refetchCoinDetail 
  } = useApi(() => {
    return selectedCoinId ? apiService.getCoinDetail(selectedCoinId) : Promise.resolve(null);
  }, [selectedCoinId]);

  // Handle search
  useEffect(() => {
    if (!coins) return;

    if (debouncedSearchQuery.trim()) {
      const filtered = coins.filter(coin =>
        coin.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
      );
      setFilteredCoins(filtered);
    } else {
      setFilteredCoins(coins);
    }
  }, [coins, debouncedSearchQuery]);

  // Generate highlights
  useEffect(() => {
    if (!coins || !trendingData) return;

    const coinHighlights = CoinAdapter.adaptCoinsForHighlights(coins);
    const trendingHighlight = CoinAdapter.adaptTrendingCoins(trendingData.coins.map(item => item.item));
    
    setHighlights([...coinHighlights, trendingHighlight]);
  }, [coins, trendingData]);

  const handleRefresh = () => {
    refetchCoins();
    refetchTrending();
  };

  const handleCoinClick = (coinId) => {
    setSelectedCoinId(coinId);
  };

  const handleCloseModal = () => {
    setSelectedCoinId(null);
  };

  const hasError = coinsError || trendingError;
  const isLoading = coinsLoading || trendingLoading;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/10 to-slate-900">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-sm border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-600 rounded-xl">
                <Coins className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">CryptoDash</h1>
                <p className="text-slate-400 text-sm">Live cryptocurrency market data</p>
              </div>
            </div>
            <button
              onClick={handleRefresh}
              disabled={isLoading}
              className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-xl font-medium transition-all duration-200 hover:scale-105"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Error State */}
        {hasError && (
          <ErrorState
            message={coinsError || trendingError || 'An error occurred'}
            onRetry={handleRefresh}
          />
        )}

        {/* Highlights Section */}
        {!hasError && (
          <section>
            <h2 className="text-2xl font-bold text-white mb-6">Market Highlights</h2>
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {Array.from({ length: 4 }).map((_, i) => (
                  <CardSkeleton key={i} />
                ))}
              </div>
            ) : highlights.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {highlights.map((highlight, index) => (
                  <HighlightCard
                    key={`${highlight.type}-${index}`}
                    highlight={highlight}
                    onCoinClick={handleCoinClick}
                  />
                ))}
              </div>
            ) : null}
          </section>
        )}

        {/* All Coins Table Section */}
        {!hasError && (
          <section>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <h2 className="text-2xl font-bold text-white">All Cryptocurrencies</h2>
              <SearchInput
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search by name or symbol..."
                className="w-full sm:w-80"
              />
            </div>

            {isLoading ? (
              <TableSkeleton />
            ) : filteredCoins.length > 0 ? (
              <CoinsTable
                coins={filteredCoins}
                onCoinClick={handleCoinClick}
              />
            ) : searchQuery ? (
              <EmptyState
                message="No coins found"
                description={`No cryptocurrencies match "${searchQuery}". Try adjusting your search terms.`}
              />
            ) : (
              <EmptyState
                message="No data available"
                description="Unable to load cryptocurrency data. Please try refreshing the page."
              />
            )}
          </section>
        )}
      </div>

      {/* Coin Detail Modal */}
      <CoinModal
        coin={coinDetail}
        isOpen={!!selectedCoinId}
        onClose={handleCloseModal}
        loading={coinDetailLoading}
      />
    </div>
  );
};
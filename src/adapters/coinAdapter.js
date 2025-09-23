export class CoinAdapter {
  static adaptCoinsForHighlights(coins) {
    const sortedByChange = [...coins].sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h);
    const sortedByVolume = [...coins].sort((a, b) => b.total_volume - a.total_volume);

    return [
      {
        title: 'Top Gainers (24h)',
        coins: sortedByChange.slice(0, 5),
        type: 'gainer'
      },
      {
        title: 'Top Losers (24h)',
        coins: sortedByChange.slice(-5).reverse(),
        type: 'loser'
      },
      {
        title: 'Highest Volume',
        coins: sortedByVolume.slice(0, 5),
        type: 'volume'
      }
    ];
  }

  static adaptTrendingCoins(trendingData) {
    return {
      title: 'Trending Coins',
      coins: trendingData.slice(0, 5),
      type: 'trending'
    };
  }

  static formatPrice(price) {
    if (price == null || price === undefined) {
      return 'N/A';
    }
    if (typeof price !== 'number') {
      const numPrice = parseFloat(price);
      if (isNaN(numPrice)) return 'N/A';
      price = numPrice;
    }
    if (price < 0.01) {
      return `$${price.toFixed(8)}`;
    }
    if (price < 1) {
      return `$${price.toFixed(4)}`;
    }
    return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  static formatMarketCap(marketCap) {
    if (marketCap == null || marketCap === undefined) {
      return 'N/A';
    }
    if (typeof marketCap !== 'number') {
      const numMarketCap = parseFloat(marketCap);
      if (isNaN(numMarketCap)) return 'N/A';
      marketCap = numMarketCap;
    }
    if (marketCap >= 1e12) {
      return `$${(marketCap / 1e12).toFixed(2)}T`;
    }
    if (marketCap >= 1e9) {
      return `$${(marketCap / 1e9).toFixed(2)}B`;
    }
    if (marketCap >= 1e6) {
      return `$${(marketCap / 1e6).toFixed(2)}M`;
    }
    return `$${marketCap.toLocaleString()}`;
  }

  static formatVolume(volume) {
    return this.formatMarketCap(volume);
  }

  static formatPercentage(percentage) {
    if (percentage == null || percentage === undefined) {
      return 'N/A';
    }
    if (typeof percentage !== 'number') {
      const numPercentage = parseFloat(percentage);
      if (isNaN(numPercentage)) return 'N/A';
      percentage = numPercentage;
    }
    const sign = percentage >= 0 ? '+' : '';
    return `${sign}${percentage.toFixed(2)}%`;
  }

  static getChangeColorClass(change) {
    return change >= 0 ? 'text-green-400' : 'text-red-400';
  }

  static getBgChangeColorClass(change) {
    return change >= 0 ? 'bg-green-500/10 border-green-500/20' : 'bg-red-500/10 border-red-500/20';
  }
}
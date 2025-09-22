class ApiService {
  constructor() {
    this.baseUrl = import.meta.env.VITE_COINGECKO_BASE_URL || 'https://api.coingecko.com/api/v3';
    this.apiKey = import.meta.env.VITE_COINGECKO_API_KEY;
  }

  async fetchWithErrorHandling(endpoint) {
    try {
      const url = `${this.baseUrl}${endpoint}`;
      const headers = {
        'Accept': 'application/json',
      };

      if (this.apiKey) {
        headers['x-cg-demo-api-key'] = this.apiKey;
      }

      const response = await fetch(url, { headers });
      
      if (!response.ok) {
        const errorMessage = `API request failed: ${response.status} ${response.statusText}`;
        console.error(errorMessage, { endpoint, status: response.status });
        throw new ApiError(errorMessage, response.status);
      }

      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(`Network error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async getCoins(page = 1, perPage = 50) {
    return this.fetchWithErrorHandling(
      `/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${perPage}&page=${page}&sparkline=true&price_change_percentage=24h`
    );
  }

  async getCoinDetail(id) {
    return this.fetchWithErrorHandling(
      `/coins/${id}?localization=false&tickers=false&market_data=true&community_data=true&developer_data=true&sparkline=true`
    );
  }

  async getTrendingCoins() {
    return this.fetchWithErrorHandling('/search/trending');
  }

  async searchCoins(query) {
    if (!query.trim()) return [];
    
    const allCoins = await this.getCoins(1, 250);
    return allCoins.filter(coin => 
      coin.name.toLowerCase().includes(query.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(query.toLowerCase())
    );
  }
}

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export const apiService = new ApiService();
export { ApiError };
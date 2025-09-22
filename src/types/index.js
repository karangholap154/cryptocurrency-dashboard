// Coin interface structure (for reference - JavaScript doesn't have interfaces)
// This file serves as documentation for the data structures used in the app

/*
Coin structure:
{
  id: string,
  symbol: string,
  name: string,
  image: string,
  current_price: number,
  market_cap: number,
  market_cap_rank: number,
  fully_diluted_valuation?: number,
  total_volume: number,
  high_24h: number,
  low_24h: number,
  price_change_24h: number,
  price_change_percentage_24h: number,
  market_cap_change_24h: number,
  market_cap_change_percentage_24h: number,
  circulating_supply: number,
  total_supply?: number,
  max_supply?: number,
  ath: number,
  ath_change_percentage: number,
  ath_date: string,
  atl: number,
  atl_change_percentage: number,
  atl_date: string,
  last_updated: string,
  sparkline_in_7d?: {
    price: number[]
  }
}

CoinDetail extends Coin with additional fields:
{
  description?: {
    en: string
  },
  links?: {
    homepage: string[],
    blockchain_site: string[],
    official_forum_url: string[],
    chat_url: string[],
    announcement_url: string[],
    twitter_screen_name: string,
    facebook_username: string,
    bitcointalk_thread_identifier?: number,
    telegram_channel_identifier: string,
    subreddit_url: string,
    repos_url: {
      github: string[],
      bitbucket: string[]
    }
  },
  categories: string[],
  public_notice?: string,
  additional_notices: string[],
  localization: Record<string, string>,
  public_interest_score: number,
  community_score: number,
  developer_score: number,
  liquidity_score: number
}

TrendingCoin structure:
{
  id: string,
  coin_id: number,
  name: string,
  symbol: string,
  market_cap_rank: number,
  thumb: string,
  small: string,
  large: string,
  slug: string,
  price_btc: number,
  score: number
}

TrendingResponse structure:
{
  coins: {
    item: TrendingCoin
  }[],
  nfts: any[],
  exchanges: any[]
}

HighlightCard structure:
{
  title: string,
  coins: Coin[] | TrendingCoin[],
  type: 'gainer' | 'loser' | 'volume' | 'trending'
}

ApiError structure:
{
  message: string,
  status?: number
}

SortConfig structure:
{
  key: string | null,
  direction: 'asc' | 'desc'
}
*/

export {};
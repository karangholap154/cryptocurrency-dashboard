# CryptoDash - Cryptocurrency Dashboard

A modern, production-ready cryptocurrency dashboard built with React, TypeScript, and TailwindCSS. Features live data from the CoinGecko API with comprehensive market insights.

## 🚀 Features

### Market Highlights
- **Top Gainers/Losers (24h)**: Real-time price change tracking
- **Highest Volume Coins**: Market activity indicators  
- **Trending Coins**: Community and market interest tracking
- **Responsive Card Layout**: Optimized for all devices

### Comprehensive Coins Table
- **Live Price Data**: Real-time cryptocurrency prices and market data
- **Advanced Sorting**: Sort by price, market cap, volume, 24h change
- **Search & Filter**: Debounced search by name or symbol
- **Pagination**: Efficient data loading with 20 coins per page
- **Detailed Modal Views**: Click any coin for comprehensive details

### User Experience
- **Loading States**: Skeleton loaders and smooth animations
- **Error Handling**: Graceful error recovery with retry mechanisms
- **Empty States**: Clear messaging for no results
- **Responsive Design**: Mobile-first approach with breakpoints
- **Dark Theme**: Modern glass-morphism design with purple accents

## 🛠 Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **API**: CoinGecko API v3
- **State Management**: React Hooks + Custom Hooks
- **Error Handling**: Error Boundaries + Custom Error States

## 📁 Architecture

### Design Patterns Used

1. **Adapter Pattern**: Clean separation between API responses and UI components
   - `CoinAdapter` handles data transformation and formatting
   - Decouples UI from raw API structure

2. **Custom Hooks Pattern**: Reusable logic for API calls and state management
   - `useApi` for standardized API calls with loading/error states
   - `useDebounce` for search input optimization

3. **Component Composition**: Modular, reusable components
   - Single responsibility principle
   - Clear prop interfaces with TypeScript

4. **Error Boundary Pattern**: Graceful error handling at component level

### Folder Structure
```
src/
├── adapters/          # Data transformation layer
├── components/        # Reusable UI components
├── hooks/            # Custom React hooks
├── services/         # API service layer
├── types/            # TypeScript type definitions
└── App.tsx           # Main application component
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone and install dependencies**:
```bash
git clone <repository-url>
cd crypto-dashboard
npm install
```

2. **Environment Setup**:
```bash
cp .env.example .env
```

3. **Configure CoinGecko API** (Optional):
   - Get a free API key from [CoinGecko](https://www.coingecko.com/en/api)
   - Add to `.env`:
   ```
   VITE_COINGECKO_API_KEY=your_api_key_here
   ```

4. **Start development server**:
```bash
npm run dev
```

5. **Open browser**: Navigate to `http://localhost:5173`

## 🔧 Configuration

### Environment Variables
Create a `.env` file with:

```bash
# Optional: CoinGecko API key for higher rate limits
VITE_COINGECKO_API_KEY=your_api_key_here

# API base URL (default works without API key)
VITE_COINGECKO_BASE_URL=https://api.coingecko.com/api/v3
```

**Note**: The app works without an API key but with reduced rate limits.

## 📊 API Integration

### CoinGecko API Endpoints Used
- `GET /coins/markets` - Market data for coins table
- `GET /search/trending` - Trending coins for highlights
- `GET /coins/{id}` - Detailed coin information for modals

### Rate Limiting
- **Without API Key**: 10-30 requests per minute
- **With API Key**: Higher limits based on plan
- **Error Handling**: Graceful degradation with retry mechanisms

## 🎨 Design System

### Color Palette
- **Primary**: Purple (#7C3AED) - Actions and highlights
- **Secondary**: Slate grays - Background and text
- **Success**: Green (#10B981) - Price gains
- **Error**: Red (#EF4444) - Price losses
- **Warning**: Orange (#F59E0B) - Neutral changes

### Typography
- **Headings**: Inter font family, multiple weights
- **Body**: Consistent line heights (150% body, 120% headings)
- **Contrast**: WCAG AA compliant color ratios

### Spacing System
- **8px Grid System**: Consistent spacing throughout
- **Responsive Breakpoints**: Mobile-first approach
  - Mobile: < 768px
  - Tablet: 768px - 1024px  
  - Desktop: > 1024px

## 🔒 Error Handling

### Comprehensive Error Strategy
1. **API Errors**: Network failures and rate limit handling
2. **Component Errors**: Error boundaries for crash prevention
3. **Data Validation**: Defensive coding for null/undefined values
4. **User Feedback**: Clear error messages with retry options

### Resilience Features
- **Retry Mechanisms**: Failed API calls can be retried
- **Fallback UI**: Graceful degradation when data is unavailable
- **Loading States**: Skeleton loaders prevent layout shift
- **Offline Handling**: Clear messaging for network issues

## 🚀 Performance Optimizations

### Data Management
- **Client-side Caching**: Reduced unnecessary API calls
- **Debounced Search**: 300ms delay prevents excessive requests
- **Pagination**: Efficient data loading (20 items per page)
- **Memoization**: React.useMemo for expensive calculations

### Bundle Optimization
- **Tree Shaking**: Unused code elimination
- **Code Splitting**: Dynamic imports for large components
- **Asset Optimization**: Optimized images and fonts

## 🧪 Testing Strategy

### Component Testing
- **Render Tests**: Ensure components mount correctly
- **Interaction Tests**: User event handling
- **Error State Tests**: Error boundary functionality

### API Testing
- **Service Layer Tests**: API adapter functionality
- **Error Handling Tests**: Network failure scenarios
- **Data Transformation Tests**: Adapter pattern validation

## 🔮 Future Improvements

### Phase 2 Features
- [ ] **Dark/Light Mode Toggle**: Theme switching capability
- [ ] **Infinite Scroll**: Alternative to pagination
- [ ] **Price Charts**: Sparkline integration with Chart.js
- [ ] **Favorites System**: Save preferred cryptocurrencies
- [ ] **Price Alerts**: Notification system for price targets

### Performance Enhancements
- [ ] **Service Worker**: Offline functionality
- [ ] **Virtual Scrolling**: Handle large datasets
- [ ] **Data Streaming**: WebSocket integration for real-time updates
- [ ] **Advanced Caching**: Redis/IndexedDB integration

### User Experience
- [ ] **Advanced Filters**: Price ranges, market cap filters
- [ ] **Portfolio Tracking**: Investment tracking functionality
- [ ] **Comparison Tool**: Side-by-side coin analysis
- [ ] **News Integration**: Cryptocurrency news feed

## 📈 Assumptions & Limitations

### Current Assumptions
- Users primarily interested in top 100+ cryptocurrencies
- USD pricing is the primary currency preference
- Mobile-first usage pattern
- Real-time data updates not critical (refresh-based updates)

### Technical Limitations  
- **Rate Limits**: API call restrictions without premium key
- **Historical Data**: Limited to 24h/7d changes (no extensive history)
- **Real-time Updates**: Polling-based, not WebSocket streaming
- **Offline Support**: Requires internet connection

### Browser Support
- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+
- **Mobile**: iOS Safari 14+, Android Chrome 90+
- **No IE Support**: Modern ES6+ features used throughout

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For questions or issues:
- Open a GitHub issue
- Check existing documentation
- Review API documentation at [CoinGecko API Docs](https://www.coingecko.com/en/api/documentation)

---

**Built with ❤️ using React + TypeScript + TailwindCSS**
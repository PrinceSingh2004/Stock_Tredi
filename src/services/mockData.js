// Mock Data Services for Stock Platform

export const marketIndices = [
  { symbol: 'NIFTY 50', value: 22453.30, change: 124.50, changePercent: 0.56, positive: true },
  { symbol: 'SENSEX', value: 73806.15, change: 350.20, changePercent: 0.48, positive: true },
  { symbol: 'NASDAQ', value: 16274.94, change: -45.10, changePercent: -0.28, positive: false },
  { symbol: 'S&P 500', value: 5147.21, change: 12.01, changePercent: 0.23, positive: true }
];

export const trendingStocks = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 173.50, change: 2.30, changePercent: 1.34, positive: true, volume: '52M' },
  { symbol: 'NVDA', name: 'NVIDIA Corp', price: 890.12, change: 45.30, changePercent: 5.36, positive: true, volume: '89M' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 175.22, change: -4.50, changePercent: -2.50, positive: false, volume: '110M' },
  { symbol: 'MSFT', name: 'Microsoft', price: 420.55, change: 1.25, changePercent: 0.30, positive: true, volume: '22M' },
  { symbol: 'RELIANCE', name: 'Reliance Ind', price: 2950.40, change: 35.60, changePercent: 1.22, positive: true, volume: '8.5M' },
  { symbol: 'TCS', name: 'Tata Consultancy', price: 4050.10, change: -15.20, changePercent: -0.37, positive: false, volume: '2.1M' }
];

export const initialPortfolio = [
  { symbol: 'AAPL', name: 'Apple Inc.', quantity: 15, avgPrice: 165.20, currentPrice: 173.50, change: 8.30, changePercent: 5.02 },
  { symbol: 'MSFT', name: 'Microsoft Corp', quantity: 10, avgPrice: 405.00, currentPrice: 420.55, change: 15.55, changePercent: 3.84 },
  { symbol: 'NVDA', name: 'NVIDIA Corp', quantity: 5, avgPrice: 750.30, currentPrice: 890.12, change: 139.82, changePercent: 18.63 }
];

export const initialWatchlist = [
  trendingStocks[2], // TSLA
  trendingStocks[4], // RELIANCE
];

export const initialOrders = [
  { id: 'O1X9A', type: 'BUY', symbol: 'NVDA', name: 'NVIDIA Corp', quantity: 5, price: 750.30, total: 3751.50, date: new Date(Date.now() - 86400000 * 2).toISOString() },
  { id: 'O2B4C', type: 'BUY', symbol: 'AAPL', name: 'Apple Inc.', quantity: 15, price: 165.20, total: 2478.00, date: new Date(Date.now() - 86400000 * 5).toISOString() },
  { id: 'O3C7D', type: 'BUY', symbol: 'MSFT', name: 'Microsoft Corp', quantity: 10, price: 405.00, total: 4050.00, date: new Date(Date.now() - 86400000 * 7).toISOString() },
];

// Recharts Dummy Data Generators
export const generateChartData = (dataPoints = 30, basePrice = 100, volatility = 5) => {
  const data = [];
  let currentPrice = basePrice;
  const now = new Date();
  
  for (let i = dataPoints; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    // Random walk
    const change = (Math.random() - 0.45) * volatility;
    currentPrice = Math.max(1, currentPrice + change);
    
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      price: parseFloat(currentPrice.toFixed(2)),
      volume: Math.floor(Math.random() * 1000000) + 500000
    });
  }
  
  return data;
};

export const aiRecommendations = {
  AAPL: { sentiment: 'Bullish', risk: 'Low', target: 200, signal: 'BUY' },
  NVDA: { sentiment: 'Strong Bullish', risk: 'Medium', target: 1000, signal: 'STRONG BUY' },
  TSLA: { sentiment: 'Bearish', risk: 'High', target: 150, signal: 'HOLD' },
  MSFT: { sentiment: 'Neutral', risk: 'Low', target: 435, signal: 'BUY' }
};

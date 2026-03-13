import React from 'react';
import { trendingStocks } from '../services/mockData';
import { Sparklines, SparklinesLine } from 'react-sparklines';
import './TrendingStocks.css';

const TrendingStocksList = ({ onSelectStock }) => {
  // Generate slightly random sparkline data
  const generateSparkline = (positive) => {
    return Array.from({ length: 20 }, () => Math.random() * 50 + (positive ? 20 : 0))
      .sort((a, b) => positive ? a - b + (Math.random()*10 - 5) : b - a + (Math.random()*10 - 5));
  };

  return (
    <div className="trending-stocks glass-panel">
      <div className="trending-header">
        <h3>Trending Stocks</h3>
        <button className="btn-secondary btn-sm">View All</button>
      </div>
      
      <div className="stocks-list">
        {trendingStocks.map(stock => {
          const sparkData = generateSparkline(stock.positive);
          return (
            <div 
              key={stock.symbol} 
              className="stock-list-item"
              onClick={() => onSelectStock && onSelectStock(stock)}
            >
              <div className="stock-info">
                <div className="stock-avatar">
                  {stock.symbol.substring(0, 1)}
                </div>
                <div className="stock-names">
                  <span className="stock-symbol">{stock.symbol}</span>
                  <span className="stock-name">{stock.name}</span>
                </div>
              </div>
              
              <div className="stock-sparkline">
                <Sparklines data={sparkData} width={100} height={30} margin={5}>
                  <SparklinesLine color={stock.positive ? 'var(--color-success)' : 'var(--color-danger)'} style={{ strokeWidth: 3, fill: 'none' }} />
                </Sparklines>
              </div>

              <div className="stock-price-info">
                <span className="stock-price">${stock.price.toFixed(2)}</span>
                <span className={`stock-change ${stock.positive ? 'text-success' : 'text-danger'}`}>
                  {stock.positive ? '+' : ''}{stock.changePercent.toFixed(2)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TrendingStocksList;

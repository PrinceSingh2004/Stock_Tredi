import React, { useState } from 'react';
import StockChart from '../components/StockChart';
import TradingPanel from '../components/TradingPanel';
import AIFeatures from '../components/AIFeatures';
import NewsSentiment from '../components/NewsSentiment';
import { trendingStocks } from '../services/mockData';
import './StockView.css';
import { ArrowLeft } from 'lucide-react';

const StockView = ({ stock = trendingStocks[0], onBack }) => {
  return (
    <div className="stock-view-container animate-fade-in">
      <button className="back-btn text-muted" onClick={onBack}>
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <div className="stock-view-header">
        <div className="stock-title-section">
          <div className="stock-avatar-large">
            {stock.symbol.substring(0, 1)}
          </div>
          <div>
            <h1 className="stock-symbol-large">{stock.symbol}</h1>
            <span className="stock-name-large text-muted">{stock.name}</span>
          </div>
        </div>
        <div className="stock-price-section">
          <h2 className="current-price-large">${stock.price.toFixed(2)}</h2>
          <span className={`price-change-large ${stock.positive ? 'text-success' : 'text-danger'}`}>
            {stock.positive ? '+' : ''}{stock.change.toFixed(2)} ({stock.positive ? '+' : ''}{stock.changePercent.toFixed(2)}%)
          </span>
        </div>
      </div>

      <div className="stock-view-grid">
        <div className="main-column">
          <StockChart stock={stock} />
          <AIFeatures stock={stock} />
        </div>
        <div className="side-column">
          <TradingPanel stock={stock} />
          <NewsSentiment />
        </div>
      </div>
    </div>
  );
};

export default StockView;

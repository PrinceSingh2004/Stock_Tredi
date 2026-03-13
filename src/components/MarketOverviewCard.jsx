import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { marketIndices } from '../services/mockData';
import './MarketOverview.css';

const MarketOverviewCard = () => {
  return (
    <div className="market-overview-grid">
      {marketIndices.map(index => (
        <div key={index.symbol} className="glass-panel index-card">
          <div className="index-header">
            <span className="index-name">{index.symbol}</span>
            <span className={`index-change-pill ${index.positive ? 'positive' : 'negative'}`}>
              {index.positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              {Math.abs(index.changePercent)}%
            </span>
          </div>
          <div className="index-value">
            {index.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className={`index-points ${index.positive ? 'text-success' : 'text-danger'}`}>
            {index.positive ? '+' : ''}{index.change.toFixed(2)}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MarketOverviewCard;

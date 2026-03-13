import React from 'react';
import { useAppContext } from '../context/AppContext';
import { TrendingUp, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { generateChartData } from '../services/mockData';
import './PortfolioSummary.css';

const PortfolioSummary = () => {
  const { walletBalance, portfolioValue } = useAppContext();
  const totalValue = walletBalance + portfolioValue;
  const dummyChartData = React.useMemo(() => generateChartData(30, totalValue, totalValue * 0.02), [totalValue]);
  
  const dailyChange = 1245.50; // Mock change for visual purposes
  const dailyChangePercent = 2.45;
  const isPositive = dailyChange >= 0;

  return (
    <div className="portfolio-summary glass-panel">
      <div className="portfolio-header">
        <div className="portfolio-balance section">
          <span className="label">Total Balance</span>
          <h2 className="value">${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h2>
          <div className={`change ${isPositive ? 'text-success' : 'text-danger'}`}>
            {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
            <span>${Math.abs(dailyChange).toFixed(2)} ({Math.abs(dailyChangePercent)}%)</span>
            <span className="text-muted ml-1">Today</span>
          </div>
        </div>

        <div className="portfolio-stats section">
          <div className="stat-item">
            <div className="stat-icon-wrap bg-success-dim text-success">
              <TrendingUp size={20} />
            </div>
            <div className="stat-info">
              <span className="label">Invested</span>
              <span className="val">${portfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon-wrap text-brand" style={{ background: 'rgba(37,99,235,0.15)' }}>
              <Wallet size={20} />
            </div>
            <div className="stat-info">
              <span className="label">Buying Power</span>
              <span className="val">${walletBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="portfolio-chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={dummyChartData}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={isPositive ? "var(--color-success)" : "var(--color-danger)"} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={isPositive ? "var(--color-success)" : "var(--color-danger)"} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Area 
              type="monotone" 
              dataKey="price" 
              stroke={isPositive ? "var(--color-success)" : "var(--color-danger)"} 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorValue)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PortfolioSummary;

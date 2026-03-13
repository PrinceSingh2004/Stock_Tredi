import React from 'react';
import MarketOverviewCard from '../components/MarketOverviewCard';
import PortfolioSummary from '../components/PortfolioSummary';
import TrendingStocksList from '../components/TrendingStocksList';
import './Dashboard.css';

const Dashboard = ({ onSelectStock }) => {
  return (
    <div className="dashboard-container">
      <MarketOverviewCard />
      
      <div className="dashboard-grid">
        <div className="dashboard-main-col">
          <PortfolioSummary />
        </div>
        <div className="dashboard-side-col">
          <TrendingStocksList onSelectStock={onSelectStock} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

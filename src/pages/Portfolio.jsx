import React from 'react';
import { useAppContext } from '../context/AppContext';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import './Portfolio.css';

const Portfolio = ({ onSelectStock }) => {
  const { portfolio, portfolioValue } = useAppContext();

  return (
    <div className="portfolio-page animate-fade-in">
      <h1 className="page-title">Your Portfolio</h1>
      
      <div className="portfolio-table-wrapper glass-panel">
        <div className="table-header-row">
          <div className="col">Asset</div>
          <div className="col right">Price</div>
          <div className="col right">Holdings</div>
          <div className="col right">Avg Price</div>
          <div className="col right">Total Return</div>
        </div>

        {portfolio.length === 0 ? (
          <div className="empty-state">
            <p className="text-muted">You don't own any stocks yet.</p>
          </div>
        ) : (
          <div className="table-body">
            {portfolio.map((stock) => {
              const currentValue = stock.quantity * stock.currentPrice;
              const investedValue = stock.quantity * stock.avgPrice;
              const totalReturn = currentValue - investedValue;
              const returnPercent = (totalReturn / investedValue) * 100;
              const isPositive = totalReturn >= 0;

              return (
                <div 
                  key={stock.symbol} 
                  className="table-row hoverable"
                  onClick={() => onSelectStock && onSelectStock(stock)}
                >
                  <div className="col asset-col">
                    <div className="stock-avatar">{stock.symbol.substring(0, 1)}</div>
                    <div>
                      <div className="stock-symbol">{stock.symbol}</div>
                      <div className="stock-name text-muted">{stock.name}</div>
                    </div>
                  </div>
                  <div className="col right price-col">
                    <div className="text-primary font-bold">${stock.currentPrice.toFixed(2)}</div>
                    <div className={`price-change ${stock.change >= 0 ? 'text-success' : 'text-danger'}`}>
                      {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                    </div>
                  </div>
                  <div className="col right holdings-col">
                    <div className="text-primary font-bold">${currentValue.toFixed(2)}</div>
                    <div className="text-muted">{stock.quantity} shares</div>
                  </div>
                  <div className="col right text-primary">
                    ${stock.avgPrice.toFixed(2)}
                  </div>
                  <div className="col right">
                    <div className={`return-val ${isPositive ? 'text-success' : 'text-danger'} font-bold`}>
                      {isPositive ? '+' : ''}${totalReturn.toFixed(2)}
                    </div>
                    <div className={`return-pct ${isPositive ? 'text-success' : 'text-danger'}`}>
                      {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      {Math.abs(returnPercent).toFixed(2)}%
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;

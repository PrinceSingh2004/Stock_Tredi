import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Sparklines, SparklinesLine } from 'react-sparklines';

const Watchlist = ({ onSelectStock }) => {
  const { watchlist } = useAppContext();

  const generateSparkline = (positive) => {
    return Array.from({ length: 20 }, () => Math.random() * 50 + (positive ? 20 : 0))
      .sort((a, b) => positive ? a - b + (Math.random()*10 - 5) : b - a + (Math.random()*10 - 5));
  };

  return (
    <div className="portfolio-page animate-fade-in">
      <h1 className="page-title">Watchlist</h1>
      
      <div className="portfolio-table-wrapper glass-panel">
        <div className="table-header-row">
          <div className="col">Asset</div>
          <div className="col" style={{ flex: 2 }}>Trend</div>
          <div className="col right">Price</div>
          <div className="col right">Market Cap</div>
        </div>

        {watchlist.length === 0 ? (
          <div className="empty-state">
            <p className="text-muted">No stocks in your watchlist.</p>
          </div>
        ) : (
          <div className="table-body">
            {watchlist.map((stock) => {
              const sparkData = generateSparkline(stock.positive);
              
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
                  <div className="col" style={{ flex: 2, paddingRight: '40px', opacity: 0.8 }}>
                    <Sparklines data={sparkData} width={200} height={40} margin={5}>
                      <SparklinesLine color={stock.positive ? 'var(--color-success)' : 'var(--color-danger)'} style={{ strokeWidth: 3, fill: 'none' }} />
                    </Sparklines>
                  </div>
                  <div className="col right">
                    <div className="text-primary font-bold">${stock.price.toFixed(2)}</div>
                    <div className={`price-change ${stock.positive ? 'text-success' : 'text-danger'}`}>
                      {stock.positive ? '+' : ''}{stock.change.toFixed(2)} ({stock.positive ? '+' : ''}{stock.changePercent.toFixed(2)}%)
                    </div>
                  </div>
                  <div className="col right text-muted">
                    {stock.volume || 'N/A'}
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

export default Watchlist;

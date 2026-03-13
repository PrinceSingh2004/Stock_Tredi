import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import './TradingPanel.css';

const TradingPanel = ({ stock }) => {
  const { walletBalance, buyStock, sellStock, portfolio, triggerNotification } = useAppContext();
  const [orderType, setOrderType] = useState('BUY');
  const [quantity, setQuantity] = useState('');
  
  const qty = parseInt(quantity) || 0;
  const estimatedTotal = qty * stock.price;
  
  const holding = portfolio.find(s => s.symbol === stock.symbol);
  const sharesOwned = holding ? holding.quantity : 0;

  const handleTrade = () => {
    if (qty <= 0) return;
    
    if (orderType === 'BUY') {
      const success = buyStock(stock, qty);
      if (success) {
        setQuantity('');
        triggerNotification('Trade Executed', `Successfully bought ${qty} shares of ${stock.symbol} at $${stock.price.toFixed(2)}.`);
      }
    } else {
      const success = sellStock(stock, qty);
      if (success) {
        setQuantity('');
        triggerNotification('Trade Executed', `Successfully sold ${qty} shares of ${stock.symbol} at $${stock.price.toFixed(2)}.`);
      }
    }
  };

  const isBuyDisabled = orderType === 'BUY' && (qty <= 0 || estimatedTotal > walletBalance);
  const isSellDisabled = orderType === 'SELL' && (qty <= 0 || qty > sharesOwned);
  const isDisabled = orderType === 'BUY' ? isBuyDisabled : isSellDisabled;

  return (
    <div className="trading-panel glass-panel">
      <div className="trade-tabs">
        <button 
          className={`trade-tab ${orderType === 'BUY' ? 'active buy' : ''}`}
          onClick={() => setOrderType('BUY')}
        >
          Buy
        </button>
        <button 
          className={`trade-tab ${orderType === 'SELL' ? 'active sell' : ''}`}
          onClick={() => setOrderType('SELL')}
        >
          Sell
        </button>
      </div>

      <div className="trade-form">
        <div className="form-group row">
          <label>Order Type</label>
          <span className="text-primary">Market Order</span>
        </div>
        
        <div className="form-group row">
          <label>Quantity</label>
          <input 
            type="number" 
            min="1" 
            className="input-field qty-input" 
            placeholder="0" 
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </div>

        <div className="form-group row">
          <label>Current Price</label>
          <span className="text-primary">${stock.price.toFixed(2)}</span>
        </div>

        <div className="divider"></div>

        <div className="form-group row total-row">
          <label>Estimated Total</label>
          <span className="total-val">${estimatedTotal.toFixed(2)}</span>
        </div>

        <button 
          className={`btn trade-submit-btn ${orderType === 'BUY' ? 'btn-success' : 'btn-danger'}`}
          disabled={isDisabled}
          onClick={handleTrade}
        >
          {orderType === 'BUY' ? 'Buy' : 'Sell'} {stock.symbol}
        </button>

        <div className="trade-footer-info text-muted">
          {orderType === 'BUY' ? (
            <span>Buying Power: ${walletBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
          ) : (
            <span>Shares Owned: {sharesOwned}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default TradingPanel;

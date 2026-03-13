import React from 'react';
import { useAppContext } from '../context/AppContext';
import './Portfolio.css'; // Reusing some CSS since table layout is similar

const Orders = () => {
  const { orders } = useAppContext();

  return (
    <div className="portfolio-page animate-fade-in">
      <h1 className="page-title">Order History</h1>
      
      <div className="portfolio-table-wrapper glass-panel">
        <div className="table-header-row">
          <div className="col">Asset</div>
          <div className="col">Type</div>
          <div className="col right">Quantity</div>
          <div className="col right">Price</div>
          <div className="col right">Total</div>
          <div className="col right">Date</div>
          <div className="col right">Status</div>
        </div>

        {orders.length === 0 ? (
          <div className="empty-state">
            <p className="text-muted">No orders found.</p>
          </div>
        ) : (
          <div className="table-body">
            {orders.map((order) => {
              const date = new Date(order.date);
              const formattedDate = date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
              
              return (
                <div key={order.id} className="table-row">
                  <div className="col asset-col">
                    <div className="stock-avatar">{order.symbol.substring(0, 1)}</div>
                    <div>
                      <div className="stock-symbol">{order.symbol}</div>
                      <div className="order-id text-muted">#{order.id}</div>
                    </div>
                  </div>
                  <div className="col">
                    <span className={`type-badge ${order.type === 'BUY' ? 'buy' : 'sell'}`}>
                      {order.type}
                    </span>
                  </div>
                  <div className="col right font-bold">
                    {order.quantity}
                  </div>
                  <div className="col right text-primary">
                    ${order.price.toFixed(2)}
                  </div>
                  <div className="col right font-bold">
                    ${order.total.toFixed(2)}
                  </div>
                  <div className="col right text-muted">
                    {formattedDate}
                  </div>
                  <div className="col right">
                    <span className="status-badge filled">Filled</span>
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

export default Orders;

import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialOrders } from '../services/mockData';
import api from '../services/api';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children, user }) => {
  const [walletBalance, setWalletBalance] = useState(user?.walletBalance || 0);
  const [portfolio, setPortfolio] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [orders, setOrders] = useState([]);

  // Fetch initial data when user logs in
  useEffect(() => {
    if (user) {
      setWalletBalance(user.walletBalance);
      
      const fetchData = async () => {
        try {
          const [portRes, watchRes] = await Promise.all([
            api.get('/portfolio'),
            api.get('/watchlist')
          ]);
          setPortfolio(portRes.data);
          setWatchlist(watchRes.data);
        } catch (error) {
          console.error("Failed to fetch initial user data", error);
        }
      };
      
      fetchData();
    } else {
      setPortfolio([]);
      setWatchlist([]);
      setOrders([]);
    }
  }, [user]);

  // Real-time Stock Price Simulation via WebSockets
  useEffect(() => {
    // Only connect if there is a portfolio to update
    if (portfolio.length === 0) return;

    import('socket.io-client').then(({ io }) => {
      const socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000');
      
      socket.on('price_tick', () => {
        setPortfolio(prevPortfolio => {
          return prevPortfolio.map(stock => {
            // Simulated volatile tick
            const changePercent = (Math.random() - 0.48) * 0.005;
            const newPrice = stock.currentPrice * (1 + changePercent);
            const priceDiff = newPrice - stock.averagePrice;
            
            return {
              ...stock,
              currentPrice: newPrice,
              change: priceDiff,
              changePercent: (priceDiff / stock.averagePrice) * 100
            };
          });
        });
      });

      return () => {
        socket.disconnect();
      };
    });
  }, [portfolio.length]);

  // Computed Portfolio Value
  const getPortfolioValue = () => {
    return portfolio.reduce((total, stock) => total + (stock.quantity * stock.averagePrice), 0); // Using average price as mock current for rendering until sockets exist
  };

  const [portfolioValue, setPortfolioValue] = useState(getPortfolioValue());

  useEffect(() => {
    setPortfolioValue(getPortfolioValue());
  }, [portfolio]);

  const buyStock = async (stock, quantity) => {
    try {
      const res = await api.post('/trade/buy', {
        stockSymbol: stock.symbol,
        stockName: stock.name,
        quantity,
        price: stock.currentPrice
      });
      
      setWalletBalance(res.data.walletBalance);
      
      // Update local portfolio array with new data
      setPortfolio(prev => {
        const existingIdx = prev.findIndex(s => s.stockSymbol === stock.symbol);
        if (existingIdx >= 0) {
          const newArr = [...prev];
          newArr[existingIdx] = res.data.portfolio;
          return newArr;
        }
        return [...prev, res.data.portfolio];
      });

      setOrders(prev => [res.data.transaction, ...prev]);
      return true;
    } catch (error) {
      alert(error.response?.data?.message || 'Buy failed');
      return false;
    }
  };

  const sellStock = async (stock, quantity) => {
    try {
      const res = await api.post('/trade/sell', {
        stockSymbol: stock.symbol,
        quantity,
        price: stock.currentPrice
      });
      
      setWalletBalance(res.data.walletBalance);
      
      // Update local portfolio
      setPortfolio(prev => {
        const item = prev.find(s => s.stockSymbol === stock.symbol);
        if (item && item.quantity === Number(quantity)) {
          return prev.filter(s => s.stockSymbol !== stock.symbol);
        }
        return prev.map(s => s.stockSymbol === stock.symbol ? { ...s, quantity: s.quantity - Number(quantity) } : s);
      });

      setOrders(prev => [res.data.transaction, ...prev]);
      return true;
    } catch (error) {
      alert(error.response?.data?.message || 'Sell failed');
      return false;
    }
  };

  const toggleWatchlist = async (stock) => {
    try {
      const exists = watchlist.find(s => s.stockSymbol === stock.symbol);
      if (exists) {
        await api.delete(`/watchlist/remove/${stock.symbol}`);
        setWatchlist(prev => prev.filter(s => s.stockSymbol !== stock.symbol));
      } else {
        const res = await api.post('/watchlist/add', {
          stockSymbol: stock.symbol,
          stockName: stock.name
        });
        setWatchlist(prev => [...prev, res.data]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const triggerNotification = (title, body) => {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(title, { body, icon: '/favicon.ico' });
    } else if ("Notification" in window && Notification.permission !== "denied") {
      Notification.requestPermission().then(permission => {
        if (permission === "granted") {
          new Notification(title, { body, icon: '/favicon.ico' });
        }
      });
    }
  };

  const value = {
    walletBalance,
    portfolio,
    portfolioValue,
    watchlist,
    orders,
    buyStock,
    sellStock,
    toggleWatchlist,
    triggerNotification
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

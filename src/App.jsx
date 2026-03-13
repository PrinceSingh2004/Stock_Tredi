import React, { useState, useEffect } from 'react';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import StockView from './pages/StockView';
import Portfolio from './pages/Portfolio';
import Orders from './pages/Orders';
import Watchlist from './pages/Watchlist';
import Login from './pages/Login';
import api from './services/api';

function App() {
  const [theme, setTheme] = useState('dark');
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedStock, setSelectedStock] = useState(null);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('tredix_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  // Connection check
  useEffect(() => {
    const checkConnection = async () => {
      try {
        const res = await api.get('/ping');
        console.log('Backend connected:', res.data);
      } catch (err) {
        console.error('Backend connection failed:', err);
        // We won't alert here to avoid annoying the user on every reload if it's transient,
        // but it will be in the console.
      }
    };
    checkConnection();
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleLogin = async (userData, isRegister = false) => {
    try {
      const endpoint = isRegister ? '/auth/register' : '/auth/login';
      const response = await api.post(endpoint, userData);
      
      setUser(response.data);
      localStorage.setItem('tredix_user', JSON.stringify(response.data));
    } catch (error) {
      console.error('Auth error detail:', error);
      const errorMsg = error.response?.data?.message || error.message || 'Authentication failed';
      alert(`Error: ${errorMsg}`);
      throw error;
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('tredix_user');
  };

  const navigateToStock = (stock) => {
    setSelectedStock(stock);
    setCurrentView('stock_view');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const renderView = () => {
    switch(currentView) {
      case 'dashboard':
        return <Dashboard onSelectStock={navigateToStock} />;
      case 'stock_view':
        return <StockView stock={selectedStock} onBack={() => setCurrentView('dashboard')} />;
      case 'portfolio':
        return <Portfolio onSelectStock={navigateToStock} />;
      case 'orders':
        return <Orders />;
      case 'watchlist':
        return <Watchlist onSelectStock={navigateToStock} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppProvider user={user}>
      <div className={`app-container ${theme}`}>
        <div className="bg-glow"></div>
        <Layout 
          theme={theme} 
          toggleTheme={toggleTheme} 
          currentView={currentView} 
          setCurrentView={setCurrentView}
          onLogout={handleLogout}
        >
          {renderView()}
        </Layout>
      </div>
    </AppProvider>
  );
}

export default App;

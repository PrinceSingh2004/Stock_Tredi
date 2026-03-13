import React from 'react';
import { Search, Bell, Sun, Moon, User } from 'lucide-react';
import './TopNav.css';

const TopNav = ({ theme, toggleTheme }) => {
  return (
    <header className="topnav glass-panel">
      <div className="search-bar">
        <Search className="search-icon text-muted" size={18} />
        <input 
          type="text" 
          placeholder="Search stocks, ETFs, news..." 
          className="search-input"
        />
        <div className="search-shortcut">⌘K</div>
      </div>

      <div className="topnav-actions">
        <button className="icon-btn text-secondary" onClick={toggleTheme}>
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <div className="notification-wrapper">
          <button className="icon-btn text-secondary">
            <Bell size={20} />
          </button>
          <span className="notification-dot"></span>
        </div>
        
        <div className="user-profile">
          <div className="avatar">
            <User size={18} />
          </div>
          <div className="user-info">
            <span className="user-name">Alex Trader</span>
            <span className="user-wallet text-brand">$24,500.00</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNav;

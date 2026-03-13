import React from 'react';
import Sidebar from './Sidebar';
import TopNav from './TopNav';
import './Layout.css';

const Layout = ({ children, theme, toggleTheme, currentView, setCurrentView, onLogout }) => {
  return (
    <div className="layout-wrapper">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} onLogout={onLogout} />
      <div className="main-content">
        <TopNav theme={theme} toggleTheme={toggleTheme} />
        <main className="content-area animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;

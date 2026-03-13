import React from 'react';
import { aiRecommendations } from '../services/mockData';
import { BrainCircuit, Activity, Target, Zap } from 'lucide-react';
import './AIFeatures.css';

const AIFeatures = ({ stock }) => {
  const rec = aiRecommendations[stock.symbol] || { sentiment: 'Neutral', risk: 'Medium', target: stock.price * 1.05, signal: 'HOLD' };

  return (
    <div className="ai-features glass-panel">
      <div className="ai-header">
        <BrainCircuit className="text-brand" size={24} />
        <h3>TrediX AI Insights</h3>
        <span className="ai-badge">Premium</span>
      </div>
      
      <div className="ai-grid">
        <div className="ai-card">
          <div className="ai-card-icon bg-success-dim text-success">
            <Zap size={18} />
          </div>
          <div className="ai-card-info">
            <span className="label">AI Signal</span>
            <span className="value">{rec.signal}</span>
          </div>
        </div>

        <div className="ai-card">
          <div className="ai-card-icon text-brand" style={{ background: 'rgba(37,99,235,0.15)' }}>
            <Activity size={18} />
          </div>
          <div className="ai-card-info">
            <span className="label">Sentiment Focus</span>
            <span className="value">{rec.sentiment}</span>
          </div>
        </div>

        <div className="ai-card">
          <div className="ai-card-icon" style={{ background: 'rgba(245, 158, 11, 0.15)', color: 'var(--color-warning)' }}>
            <Target size={18} />
          </div>
          <div className="ai-card-info">
            <span className="label">Risk Level</span>
            <span className="value">{rec.risk}</span>
          </div>
        </div>

        <div className="ai-card">
          <div className="ai-card-icon bg-success-dim text-success">
            <ArrowUpRight size={18} />
          </div>
          <div className="ai-card-info">
            <span className="label">1Yr Target</span>
            <span className="value">${rec.target.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Need to import ArrowUpRight here
import { ArrowUpRight } from 'lucide-react';

export default AIFeatures;

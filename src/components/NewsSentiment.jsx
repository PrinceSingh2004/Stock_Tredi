import React from 'react';
import { Newspaper } from 'lucide-react';
import './NewsSentiment.css';

const mockNews = [
  { id: 1, source: 'Reuters', title: 'Tech Stocks Surge Amid Strong Earnings Reports', time: '2h ago', sentiment: 'positive' },
  { id: 2, source: 'Bloomberg', title: 'Global Indices Show Mixed Results on Interest Rate Fears', time: '4h ago', sentiment: 'neutral' },
  { id: 3, source: 'CNBC', title: 'AI Advancements Lead to Massive Rally in Semiconductors', time: '5h ago', sentiment: 'positive' },
  { id: 4, source: 'Wall Street Journal', title: 'Regulatory Scrutiny Increases for Big Tech Firms', time: '8h ago', sentiment: 'negative' },
];

const NewsSentiment = () => {
  return (
    <div className="news-sentiment glass-panel">
      <div className="news-header">
        <Newspaper className="text-brand" size={20} />
        <h3>Market News & Sentiment</h3>
      </div>
      
      <div className="news-list">
        {mockNews.map(news => (
          <div key={news.id} className="news-item">
            <div className="news-item-content">
              <div className="news-meta">
                <span className="news-source text-brand">{news.source}</span>
                <span className="news-time text-muted">{news.time}</span>
              </div>
              <p className="news-title">{news.title}</p>
            </div>
            <div className={`sentiment-indicator ${news.sentiment}`}></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsSentiment;

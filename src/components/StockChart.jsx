import React, { useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { generateChartData } from '../services/mockData';
import './StockChart.css';

const StockChart = ({ stock }) => {
  const [timeRange, setTimeRange] = useState('1M');
  
  const data = useMemo(() => {
    const points = timeRange === '1D' ? 24 : timeRange === '1W' ? 7 : timeRange === '1M' ? 30 : 365;
    return generateChartData(points, stock.price, stock.price * 0.05);
  }, [stock, timeRange]);

  const ranges = ['1D', '1W', '1M', '3M', '1Y', 'ALL'];

  return (
    <div className="stock-chart-card glass-panel">
      <div className="chart-header">
        <h3>Price History</h3>
        <div className="time-filters">
          {ranges.map(range => (
            <button 
              key={range} 
              className={`filter-btn ${timeRange === range ? 'active' : ''}`}
              onClick={() => setTimeRange(range)}
            >
              {range}
            </button>
          ))}
        </div>
      </div>
      
      <div className="chart-container" style={{ height: 350, width: '100%', marginTop: 20 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={stock.positive ? "var(--color-success)" : "var(--color-danger)"} stopOpacity={0.4}/>
                <stop offset="95%" stopColor={stock.positive ? "var(--color-success)" : "var(--color-danger)"} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" opacity={0.5} />
            <XAxis dataKey="date" stroke="var(--text-muted)" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
            <YAxis domain={['auto', 'auto']} stroke="var(--text-muted)" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} tickFormatter={(val) => `$${val}`} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--bg-panel)', borderColor: 'var(--border-color)', borderRadius: 8, backdropFilter: 'var(--glass-blur)' }}
              itemStyle={{ color: 'var(--text-primary)' }}
            />
            <Area type="monotone" dataKey="price" stroke={stock.positive ? "var(--color-success)" : "var(--color-danger)"} strokeWidth={2} fill="url(#colorPrice)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StockChart;

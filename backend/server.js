const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}));
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Health check
app.get('/api/ping', (req, res) => {
  res.json({ status: 'ok', time: new Date() });
});

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/portfolio', require('./routes/portfolioRoutes'));
app.use('/api/trade', require('./routes/tradeRoutes'));
app.use('/api/watchlist', require('./routes/watchlistRoutes'));

// Basic route
app.get('/', (req, res) => {
  res.send('TrediX API is running...');
});

const startServer = async () => {
  try {
    // Connect to database first
    await connectDB();

    const PORT = process.env.PORT || 5000;
    const server = app.listen(PORT, '127.0.0.1', () => {
      console.log(`Server running on http://127.0.0.1:${PORT}`);
    });

    // Setup Socket.io for Real-Time Price Simulation
    const io = require('socket.io')(server, {
      cors: {
        origin: '*',
        methods: ['GET', 'POST']
      }
    });

    io.on('connection', (socket) => {
      console.log('Client connected for real-time updates');

      const interval = setInterval(() => {
        socket.emit('price_tick', { timestamp: Date.now() });
      }, 3000);

      socket.on('disconnect', () => {
        clearInterval(interval);
        console.log('Client disconnected');
      });
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

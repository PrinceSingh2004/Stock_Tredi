const mongoose = require('mongoose');

const WatchlistSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  stockSymbol: {
    type: String,
    required: true,
  },
  stockName: {
    type: String,
    required: true,
  }
}, { timestamps: true });

// Ensure a user only has one watchlist item per stock
WatchlistSchema.index({ user: 1, stockSymbol: 1 }, { unique: true });

module.exports = mongoose.model('Watchlist', WatchlistSchema);

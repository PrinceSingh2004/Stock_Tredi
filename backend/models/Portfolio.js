const mongoose = require('mongoose');

const PortfolioSchema = new mongoose.Schema({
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
  },
  quantity: {
    type: Number,
    required: true,
    default: 0,
  },
  averagePrice: {
    type: Number,
    required: true,
  }
}, { timestamps: true });

// Ensure a user only has one active portfolio document per stock
PortfolioSchema.index({ user: 1, stockSymbol: 1 }, { unique: true });

module.exports = mongoose.model('Portfolio', PortfolioSchema);

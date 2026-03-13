const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const User = require('../models/User');
const Portfolio = require('../models/Portfolio');
const Transaction = require('../models/Transaction');

// @route   POST /api/trade/buy
// @desc    Execute a buy order
// @access  Private
router.post('/buy', protect, async (req, res) => {
  try {
    const { stockSymbol, stockName, quantity, price } = req.body;
    const qty = Number(quantity);
    const prc = Number(price);
    const totalCost = qty * prc;

    const user = await User.findById(req.user.id);
    
    if (user.walletBalance < totalCost) {
      return res.status(400).json({ message: 'Insufficient funds' });
    }

    // Deduct from wallet
    user.walletBalance -= totalCost;
    await user.save();

    // Update Portfolio
    let portfolioItem = await Portfolio.findOne({ user: req.user.id, stockSymbol });
    if (portfolioItem) {
      const newTotalQuantity = portfolioItem.quantity + qty;
      const newAveragePrice = ((portfolioItem.quantity * portfolioItem.averagePrice) + totalCost) / newTotalQuantity;
      
      portfolioItem.quantity = newTotalQuantity;
      portfolioItem.averagePrice = newAveragePrice;
      await portfolioItem.save();
    } else {
      portfolioItem = await Portfolio.create({
        user: req.user.id,
        stockSymbol,
        stockName,
        quantity: qty,
        averagePrice: prc,
      });
    }

    // Record Transaction
    const transaction = await Transaction.create({
      user: req.user.id,
      stockSymbol,
      type: 'BUY',
      quantity: qty,
      price: prc,
      total: totalCost,
    });

    res.status(201).json({ 
      message: 'Buy order successful', 
      walletBalance: user.walletBalance,
      transaction,
      portfolio: portfolioItem
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

// @route   POST /api/trade/sell
// @desc    Execute a sell order
// @access  Private
router.post('/sell', protect, async (req, res) => {
  try {
    const { stockSymbol, quantity, price } = req.body;
    const qty = Number(quantity);
    const prc = Number(price);
    const totalRevenue = qty * prc;

    const user = await User.findById(req.user.id);
    const portfolioItem = await Portfolio.findOne({ user: req.user.id, stockSymbol });

    if (!portfolioItem || portfolioItem.quantity < qty) {
      return res.status(400).json({ message: 'Insufficient shares' });
    }

    // Add to wallet
    user.walletBalance += totalRevenue;
    await user.save();

    // Update Portfolio
    if (portfolioItem.quantity === qty) {
      // Sold all shares
      await Portfolio.findByIdAndDelete(portfolioItem._id);
    } else {
      portfolioItem.quantity -= qty;
      await portfolioItem.save();
    }

    // Record Transaction
    const transaction = await Transaction.create({
      user: req.user.id,
      stockSymbol,
      type: 'SELL',
      quantity: qty,
      price: prc,
      total: totalRevenue,
    });

    res.status(201).json({ 
      message: 'Sell order successful', 
      walletBalance: user.walletBalance,
      transaction,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

module.exports = router;

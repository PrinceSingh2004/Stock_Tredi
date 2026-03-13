const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Watchlist = require('../models/Watchlist');

// @route   GET /api/watchlist
// @desc    Get user watchlist
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const watchlist = await Watchlist.find({ user: req.user.id });
    res.json(watchlist);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

// @route   POST /api/watchlist/add
// @desc    Add stock to watchlist
// @access  Private
router.post('/add', protect, async (req, res) => {
  try {
    const { stockSymbol, stockName } = req.body;
    
    // Check if exists
    const exists = await Watchlist.findOne({ user: req.user.id, stockSymbol });
    if (exists) {
      return res.status(400).json({ message: 'Stock already in watchlist' });
    }

    const item = await Watchlist.create({
      user: req.user.id,
      stockSymbol,
      stockName
    });

    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

// @route   DELETE /api/watchlist/remove/:symbol
// @desc    Remove stock from watchlist
// @access  Private
router.delete('/remove/:symbol', protect, async (req, res) => {
  try {
    await Watchlist.findOneAndDelete({ user: req.user.id, stockSymbol: req.params.symbol });
    res.json({ message: 'Removed from watchlist' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

module.exports = router;

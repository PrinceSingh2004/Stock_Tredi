const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Portfolio = require('../models/Portfolio');

// @route   GET /api/portfolio
// @desc    Get user portfolio
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const portfolio = await Portfolio.find({ user: req.user.id });
    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

module.exports = router;

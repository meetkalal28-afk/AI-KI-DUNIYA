const Review = require('../models/Review');
const { validationResult } = require('express-validator');

const reviewController = {
  getAll: (req, res) => {
    try {
      const { ai_tool_id, status, limit, offset } = req.query;
      const reviews = Review.getAll({ ai_tool_id, status, limit, offset });
      res.json({ success: true, count: reviews.length, data: reviews });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getById: (req, res) => {
    try {
      const review = Review.getById(req.params.id);
      if (!review) {
        return res.status(404).json({ success: false, message: 'Review not found' });
      }
      res.json({ success: true, data: review });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  create: (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      // Check if user already reviewed this tool
      const existing = Review.getByUserAndTool(req.body.user_id, req.body.ai_tool_id);
      if (existing) {
        return res.status(400).json({ success: false, message: 'You have already reviewed this tool' });
      }

      const review = Review.create(req.body);
      res.status(201).json({ success: true, message: 'Review submitted', data: review });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  update: (req, res) => {
    try {
      Review.update(req.params.id, req.body);
      res.json({ success: true, message: 'Review updated' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  delete: (req, res) => {
    try {
      Review.delete(req.params.id);
      res.json({ success: true, message: 'Review deleted' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getStats: (req, res) => {
    try {
      const { ai_tool_id } = req.query;
      if (!ai_tool_id) {
        return res.status(400).json({ success: false, message: 'AI tool ID is required' });
      }
      res.json({ success: true, data: Review.getStats(ai_tool_id) });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};

module.exports = reviewController;
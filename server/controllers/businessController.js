const BusinessIdea = require('../models/BusinessIdea');
const { validationResult } = require('express-validator');

const businessController = {
  getAll: (req, res) => {
    try {
      const { category, status, limit, offset } = req.query;
      const ideas = BusinessIdea.getAll({ category, status, limit, offset });
      res.json({ success: true, count: ideas.length, data: ideas });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getById: (req, res) => {
    try {
      const idea = BusinessIdea.getById(req.params.id);
      if (!idea) {
        return res.status(404).json({ success: false, message: 'Business idea not found' });
      }
      res.json({ success: true, data: idea });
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
      const idea = BusinessIdea.create(req.body);
      res.status(201).json({ success: true, message: 'Business idea created', data: idea });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  update: (req, res) => {
    try {
      BusinessIdea.update(req.params.id, req.body);
      res.json({ success: true, message: 'Business idea updated' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  delete: (req, res) => {
    try {
      BusinessIdea.delete(req.params.id);
      res.json({ success: true, message: 'Business idea deleted' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getStats: (req, res) => {
    try {
      res.json({ success: true, data: BusinessIdea.getStats() });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};

module.exports = businessController;
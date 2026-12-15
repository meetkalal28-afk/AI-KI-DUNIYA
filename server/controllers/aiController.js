const AI = require('../models/AI');
const { validationResult } = require('express-validator');

const aiController = {
  getAllAI: (req, res) => {
    try {
      const { category, featured, trending, limit, offset, search, sort, order } = req.query;
      const aiTools = AI.getAll({
        category,
        featured: featured === 'true' ? true : featured === 'false' ? false : undefined,
        trending: trending === 'true' ? true : trending === 'false' ? false : undefined,
        limit: limit ? parseInt(limit) : undefined,
        offset: offset ? parseInt(offset) : undefined,
        search,
        sort,
        order,
      });
      res.json({ success: true, count: aiTools.length, data: aiTools });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getAIById: (req, res) => {
    try {
      const tool = AI.getById(req.params.id);
      if (!tool) {
        return res.status(404).json({ success: false, message: 'AI tool not found' });
      }
      // Parse JSON fields
      const parsed = { ...tool };
      ['features', 'use_cases', 'supported_languages', 'tags', 'task_keywords'].forEach((key) => {
        if (parsed[key]) {
          try { parsed[key] = JSON.parse(parsed[key]); } catch (e) { parsed[key] = []; }
        }
      });
      // Increment popularity
      AI.incrementPopularity(req.params.id);
      res.json({ success: true, data: parsed });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getAIBySlug: (req, res) => {
    try {
      const tool = AI.getBySlug(req.params.slug);
      if (!tool) {
        return res.status(404).json({ success: false, message: 'AI tool not found' });
      }
      const parsed = { ...tool };
      ['features', 'use_cases', 'supported_languages', 'tags', 'task_keywords'].forEach((key) => {
        if (parsed[key]) {
          try { parsed[key] = JSON.parse(parsed[key]); } catch (e) { parsed[key] = []; }
        }
      });
      AI.incrementPopularity(req.params.id || tool.id);
      res.json({ success: true, data: parsed });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  searchByTask: (req, res) => {
    try {
      const { q, limit } = req.query;
      if (!q) {
        return res.status(400).json({ success: false, message: 'Search query is required' });
      }
      const results = AI.searchByTask(q, limit ? parseInt(limit) : 20);
      const parsed = results.map((tool) => {
        const p = { ...tool };
        ['features', 'use_cases', 'supported_languages', 'tags', 'task_keywords'].forEach((key) => {
          if (p[key]) {
            try { p[key] = JSON.parse(p[key]); } catch (e) { p[key] = []; }
          }
        });
        return p;
      });
      res.json({ success: true, query: q, count: parsed.length, data: parsed });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getCategories: (req, res) => {
    try {
      const categories = AI.getCategories();
      res.json({ success: true, count: categories.length, data: categories });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getByCategory: (req, res) => {
    try {
      const { slug } = req.params;
      const { limit } = req.query;
      const tools = AI.getByCategory(slug, limit ? parseInt(limit) : 20);
      const parsed = tools.map((tool) => {
        const p = { ...tool };
        ['features', 'use_cases', 'supported_languages', 'tags', 'task_keywords'].forEach((key) => {
          if (p[key]) {
            try { p[key] = JSON.parse(p[key]); } catch (e) { p[key] = []; }
          }
        });
        return p;
      });
      res.json({ success: true, category: slug, count: parsed.length, data: parsed });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  createAI: (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }
      const tool = AI.create(req.body);
      res.status(201).json({ success: true, message: 'AI tool created', data: tool });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  updateAI: (req, res) => {
    try {
      AI.update(req.params.id, req.body);
      res.json({ success: true, message: 'AI tool updated' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  deleteAI: (req, res) => {
    try {
      AI.delete(req.params.id);
      res.json({ success: true, message: 'AI tool deleted' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getStats: (req, res) => {
    try {
      res.json({ success: true, data: AI.getStats() });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};

module.exports = aiController;
const Article = require('../models/Article');
const { validationResult } = require('express-validator');

const articleController = {
  getAll: (req, res) => {
    try {
      const { category, language, status, limit, offset, search } = req.query;
      const articles = Article.getAll({ category, language, status, limit, offset, search });
      res.json({ success: true, count: articles.length, data: articles });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getById: (req, res) => {
    try {
      const article = Article.getById(req.params.id);
      if (!article) {
        return res.status(404).json({ success: false, message: 'Article not found' });
      }
      res.json({ success: true, data: article });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getBySlug: (req, res) => {
    try {
      const article = Article.getBySlug(req.params.slug);
      if (!article) {
        return res.status(404).json({ success: false, message: 'Article not found' });
      }
      res.json({ success: true, data: article });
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
      const article = Article.create(req.body);
      res.status(201).json({ success: true, message: 'Article created', data: article });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  update: (req, res) => {
    try {
      Article.update(req.params.id, req.body);
      res.json({ success: true, message: 'Article updated' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  delete: (req, res) => {
    try {
      Article.delete(req.params.id);
      res.json({ success: true, message: 'Article deleted' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getStats: (req, res) => {
    try {
      res.json({ success: true, data: Article.getStats() });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};

module.exports = articleController;
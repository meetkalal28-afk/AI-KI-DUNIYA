const AffiliateProgram = require('../models/AffiliateProgram');
const AffiliateClick = require('../models/AffiliateClick');
const { validationResult } = require('express-validator');

const affiliateController = {
  getAll: (req, res) => {
    try {
      const { status, limit, offset, search } = req.query;
      const programs = AffiliateProgram.getAll({ status, limit, offset, search });
      res.json({ success: true, count: programs.length, data: programs });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getById: (req, res) => {
    try {
      const program = AffiliateProgram.getById(req.params.id);
      if (!program) {
        return res.status(404).json({ success: false, message: 'Affiliate program not found' });
      }
      res.json({ success: true, data: program });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getBySlug: (req, res) => {
    try {
      const program = AffiliateProgram.getBySlug(req.params.slug);
      if (!program) {
        return res.status(404).json({ success: false, message: 'Affiliate program not found' });
      }
      res.json({ success: true, data: program });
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
      const program = AffiliateProgram.create(req.body);
      res.status(201).json({ success: true, message: 'Affiliate program created', data: program });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  update: (req, res) => {
    try {
      AffiliateProgram.update(req.params.id, req.body);
      res.json({ success: true, message: 'Affiliate program updated' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  delete: (req, res) => {
    try {
      AffiliateProgram.delete(req.params.id);
      res.json({ success: true, message: 'Affiliate program deleted' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  recordClick: (req, res) => {
    try {
      const { affiliate_program_id, user_id } = req.body;
      if (!affiliate_program_id) {
        return res.status(400).json({ success: false, message: 'Affiliate program ID is required' });
      }
      const click = AffiliateClick.create({ affiliate_program_id, user_id });
      res.json({ success: true, message: 'Click recorded', data: click });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getStats: (req, res) => {
    try {
      res.json({ success: true, data: { ...AffiliateProgram.getStats(), clicks: AffiliateClick.getStats() } });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};

module.exports = affiliateController;
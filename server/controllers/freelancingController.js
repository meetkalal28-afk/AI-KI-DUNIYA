const FreelancingOpportunity = require('../models/FreelancingOpportunity');
const { validationResult } = require('express-validator');

const freelancingController = {
  getAll: (req, res) => {
    try {
      const { category, status, limit, offset, search } = req.query;
      const opps = FreelancingOpportunity.getAll({ category, status, limit, offset, search });
      res.json({ success: true, count: opps.length, data: opps });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getById: (req, res) => {
    try {
      const opp = FreelancingOpportunity.getById(req.params.id);
      if (!opp) {
        return res.status(404).json({ success: false, message: 'Opportunity not found' });
      }
      res.json({ success: true, data: opp });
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
      const opp = FreelancingOpportunity.create(req.body);
      res.status(201).json({ success: true, message: 'Opportunity created', data: opp });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  update: (req, res) => {
    try {
      FreelancingOpportunity.update(req.params.id, req.body);
      res.json({ success: true, message: 'Opportunity updated' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  delete: (req, res) => {
    try {
      FreelancingOpportunity.delete(req.params.id);
      res.json({ success: true, message: 'Opportunity deleted' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getStats: (req, res) => {
    try {
      res.json({ success: true, data: FreelancingOpportunity.getStats() });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};

module.exports = freelancingController;
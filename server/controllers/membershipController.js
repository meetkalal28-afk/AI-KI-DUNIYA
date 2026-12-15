const Membership = require('../models/Membership');
const { validationResult } = require('express-validator');

const membershipController = {
  getAll: (req, res) => {
    try {
      const { status, limit, offset } = req.query;
      const memberships = Membership.getAll({ status, limit, offset });
      res.json({ success: true, count: memberships.length, data: memberships });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getById: (req, res) => {
    try {
      const membership = Membership.getById(req.params.id);
      if (!membership) {
        return res.status(404).json({ success: false, message: 'Membership not found' });
      }
      res.json({ success: true, data: membership });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getBySlug: (req, res) => {
    try {
      const membership = Membership.getBySlug(req.params.slug);
      if (!membership) {
        return res.status(404).json({ success: false, message: 'Membership not found' });
      }
      res.json({ success: true, data: membership });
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
      const membership = Membership.create(req.body);
      res.status(201).json({ success: true, message: 'Membership created', data: membership });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  update: (req, res) => {
    try {
      Membership.update(req.params.id, req.body);
      res.json({ success: true, message: 'Membership updated' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  delete: (req, res) => {
    try {
      Membership.delete(req.params.id);
      res.json({ success: true, message: 'Membership deleted' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getStats: (req, res) => {
    try {
      res.json({ success: true, data: Membership.getStats() });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};

module.exports = membershipController;
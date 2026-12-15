const SponsoredListing = require('../models/SponsoredListing');
const { validationResult } = require('express-validator');

const sponsoredController = {
  getAll: (req, res) => {
    try {
      const { status, limit, offset } = req.query;
      const listings = SponsoredListing.getAll({ status, limit, offset });
      res.json({ success: true, count: listings.length, data: listings });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getById: (req, res) => {
    try {
      const listing = SponsoredListing.getById(req.params.id);
      if (!listing) {
        return res.status(404).json({ success: false, message: 'Sponsored listing not found' });
      }
      res.json({ success: true, data: listing });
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
      const listing = SponsoredListing.create(req.body);
      res.status(201).json({ success: true, message: 'Sponsored listing created', data: listing });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  update: (req, res) => {
    try {
      SponsoredListing.update(req.params.id, req.body);
      res.json({ success: true, message: 'Sponsored listing updated' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  delete: (req, res) => {
    try {
      SponsoredListing.delete(req.params.id);
      res.json({ success: true, message: 'Sponsored listing deleted' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getStats: (req, res) => {
    try {
      res.json({ success: true, data: SponsoredListing.getStats() });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};

module.exports = sponsoredController;
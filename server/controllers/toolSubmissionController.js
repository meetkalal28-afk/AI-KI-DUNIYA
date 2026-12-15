const ToolSubmission = require('../models/ToolSubmission');
const { validationResult } = require('express-validator');

const toolSubmissionController = {
  getAll: (req, res) => {
    try {
      const { status, limit, offset } = req.query;
      const subs = ToolSubmission.getAll({ status, limit, offset });
      res.json({ success: true, count: subs.length, data: subs });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getById: (req, res) => {
    try {
      const sub = ToolSubmission.getById(req.params.id);
      if (!sub) {
        return res.status(404).json({ success: false, message: 'Submission not found' });
      }
      res.json({ success: true, data: sub });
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
      const sub = ToolSubmission.create(req.body);
      res.status(201).json({ success: true, message: 'Submission created', data: sub });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  update: (req, res) => {
    try {
      ToolSubmission.update(req.params.id, req.body);
      res.json({ success: true, message: 'Submission updated' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  delete: (req, res) => {
    try {
      ToolSubmission.delete(req.params.id);
      res.json({ success: true, message: 'Submission deleted' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getStats: (req, res) => {
    try {
      res.json({ success: true, data: ToolSubmission.getStats() });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};

module.exports = toolSubmissionController;
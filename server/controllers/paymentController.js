const Payment = require('../models/Payment');
const { validationResult } = require('express-validator');

const paymentController = {
  getAll: (req, res) => {
    try {
      const { user_id, status, limit, offset } = req.query;
      const payments = Payment.getAll({ user_id, status, limit, offset });
      res.json({ success: true, count: payments.length, data: payments });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getById: (req, res) => {
    try {
      const payment = Payment.getById(req.params.id);
      if (!payment) {
        return res.status(404).json({ success: false, message: 'Payment not found' });
      }
      res.json({ success: true, data: payment });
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
      const payment = Payment.create(req.body);
      res.status(201).json({ success: true, message: 'Payment created', data: payment });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  update: (req, res) => {
    try {
      Payment.update(req.params.id, req.body);
      res.json({ success: true, message: 'Payment updated' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  delete: (req, res) => {
    try {
      Payment.delete(req.params.id);
      res.json({ success: true, message: 'Payment deleted' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getStats: (req, res) => {
    try {
      res.json({ success: true, data: Payment.getStats() });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};

module.exports = paymentController;
const AnalyticsEvent = require('../models/AnalyticsEvent');

const analyticsController = {
  create: (req, res) => {
    try {
      const event = AnalyticsEvent.create(req.body);
      res.json({ success: true, data: event });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getAll: (req, res) => {
    try {
      const { event_type, limit, offset } = req.query;
      const events = AnalyticsEvent.getAll({ event_type, limit, offset });
      res.json({ success: true, count: events.length, data: events });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getStats: (req, res) => {
    try {
      res.json({ success: true, data: AnalyticsEvent.getStats() });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};

module.exports = analyticsController;
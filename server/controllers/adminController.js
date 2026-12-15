const User = require('../models/User');
const AI = require('../models/AI');

const adminController = {
  getStats: (req, res) => {
    try {
      res.json({ success: true, data: AI.getStats() });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getUsers: (req, res) => {
    try {
      const users = User.getAll();
      res.json({ success: true, count: users.length, data: users });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  updateUserRole: (req, res) => {
    try {
      const { role } = req.body;
      if (!['user', 'admin'].includes(role)) {
        return res.status(400).json({ success: false, message: 'Invalid role' });
      }
      User.updateRole(req.params.id, role);
      res.json({ success: true, message: 'User role updated' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  deleteUser: (req, res) => {
    try {
      User.delete(req.params.id);
      res.json({ success: true, message: 'User deleted' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  getAllAI: (req, res) => {
    try {
      const tools = AI.getAll();
      res.json({ success: true, count: tools.length, data: tools });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
};

module.exports = adminController;
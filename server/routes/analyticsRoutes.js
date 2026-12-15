const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');

router.post('/', analyticsController.create);
router.get('/', analyticsController.getAll);
router.get('/stats', analyticsController.getStats);

module.exports = router;
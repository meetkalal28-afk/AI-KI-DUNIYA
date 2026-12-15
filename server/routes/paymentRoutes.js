const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { protect, admin } = require('../middleware/authMiddleware');
const { body } = require('express-validator');

router.get('/', protect, admin, paymentController.getAll);
router.get('/stats', protect, admin, paymentController.getStats);
router.get('/:id', protect, paymentController.getById);

router.post('/', protect, [
  body('amount').isNumeric().withMessage('Amount must be numeric'),
  body('currency').optional().isCurrency().withMessage('Valid currency required'),
], paymentController.create);

router.put('/:id', protect, admin, paymentController.update);
router.delete('/:id', protect, admin, paymentController.delete);

module.exports = router;
const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');
const { body } = require('express-validator');

router.get('/', reviewController.getAll);
router.get('/stats', reviewController.getStats);
router.get('/:id', reviewController.getById);

router.post('/', protect, [
  body('ai_tool_id').trim().notEmpty().withMessage('AI tool ID is required'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be 1-5'),
  body('comment').optional().trim(),
], reviewController.create);

router.put('/:id', protect, reviewController.update);
router.delete('/:id', protect, reviewController.delete);

module.exports = router;
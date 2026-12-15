const express = require('express');
const router = express.Router();
const businessController = require('../controllers/businessController');
const { protect, admin } = require('../middleware/authMiddleware');
const { body } = require('express-validator');

router.get('/', businessController.getAll);
router.get('/stats', businessController.getStats);
router.get('/:id', businessController.getById);

router.post('/', protect, admin, [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('category').trim().notEmpty().withMessage('Category is required'),
], businessController.create);

router.put('/:id', protect, admin, businessController.update);
router.delete('/:id', protect, admin, businessController.delete);

module.exports = router;
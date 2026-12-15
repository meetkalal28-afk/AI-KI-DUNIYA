const express = require('express');
const router = express.Router();
const freelancingController = require('../controllers/freelancingController');
const { protect, admin } = require('../middleware/authMiddleware');
const { body } = require('express-validator');

router.get('/', freelancingController.getAll);
router.get('/stats', freelancingController.getStats);
router.get('/:id', freelancingController.getById);

router.post('/', protect, admin, [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('category').trim().notEmpty().withMessage('Category is required'),
], freelancingController.create);

router.put('/:id', protect, admin, freelancingController.update);
router.delete('/:id', protect, admin, freelancingController.delete);

module.exports = router;
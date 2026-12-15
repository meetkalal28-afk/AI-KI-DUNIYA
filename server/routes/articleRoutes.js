const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');
const { protect, admin } = require('../middleware/authMiddleware');
const { body } = require('express-validator');

router.get('/', articleController.getAll);
router.get('/stats', articleController.getStats);
router.get('/slug/:slug', articleController.getBySlug);
router.get('/:id', articleController.getById);

router.post('/', protect, admin, [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('slug').trim().notEmpty().withMessage('Slug is required'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('author').trim().notEmpty().withMessage('Author is required'),
], articleController.create);

router.put('/:id', protect, admin, articleController.update);
router.delete('/:id', protect, admin, articleController.delete);

module.exports = router;
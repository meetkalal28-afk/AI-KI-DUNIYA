const express = require('express');
const router = express.Router();
const membershipController = require('../controllers/membershipController');
const { protect, admin } = require('../middleware/authMiddleware');
const { body } = require('express-validator');

router.get('/', membershipController.getAll);
router.get('/stats', membershipController.getStats);
router.get('/slug/:slug', membershipController.getBySlug);
router.get('/:id', membershipController.getById);

router.post('/', protect, admin, [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('slug').trim().notEmpty().withMessage('Slug is required'),
], membershipController.create);

router.put('/:id', protect, admin, membershipController.update);
router.delete('/:id', protect, admin, membershipController.delete);

module.exports = router;
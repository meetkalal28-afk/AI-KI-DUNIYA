const express = require('express');
const router = express.Router();
const affiliateController = require('../controllers/affiliateController');
const { protect, admin } = require('../middleware/authMiddleware');
const { body } = require('express-validator');

router.get('/', affiliateController.getAll);
router.get('/stats', affiliateController.getStats);
router.get('/slug/:slug', affiliateController.getBySlug);
router.get('/:id', affiliateController.getById);
router.post('/click', affiliateController.recordClick);

router.post('/', protect, admin, [
  body('company_name').trim().notEmpty().withMessage('Company name is required'),
  body('company_slug').trim().notEmpty().withMessage('Company slug is required'),
  body('official_application_url').isURL().withMessage('Valid URL is required'),
], affiliateController.create);

router.put('/:id', protect, admin, affiliateController.update);
router.delete('/:id', protect, admin, affiliateController.delete);

module.exports = router;
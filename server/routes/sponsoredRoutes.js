const express = require('express');
const router = express.Router();
const sponsoredController = require('../controllers/sponsoredController');
const { protect, admin } = require('../middleware/authMiddleware');
const { body } = require('express-validator');

router.get('/', sponsoredController.getAll);
router.get('/stats', sponsoredController.getStats);
router.get('/:id', sponsoredController.getById);

router.post('/', [
  body('company_name').trim().notEmpty().withMessage('Company name is required'),
  body('company_email').isEmail().withMessage('Valid email is required'),
  body('tool_name').trim().notEmpty().withMessage('Tool name is required'),
  body('destination_url').isURL().withMessage('Valid URL is required'),
], sponsoredController.create);

router.put('/:id', protect, admin, sponsoredController.update);
router.delete('/:id', protect, admin, sponsoredController.delete);

module.exports = router;
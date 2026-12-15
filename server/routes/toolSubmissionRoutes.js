const express = require('express');
const router = express.Router();
const toolSubmissionController = require('../controllers/toolSubmissionController');
const { protect, admin } = require('../middleware/authMiddleware');
const { body } = require('express-validator');

router.get('/', protect, admin, toolSubmissionController.getAll);
router.get('/stats', protect, admin, toolSubmissionController.getStats);
router.get('/:id', toolSubmissionController.getById);

router.post('/', [
  body('ai_tool_name').trim().notEmpty().withMessage('AI tool name is required'),
  body('official_website').isURL().withMessage('Valid URL is required'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('submitter_email').isEmail().withMessage('Valid email is required'),
], toolSubmissionController.create);

router.put('/:id', protect, admin, toolSubmissionController.update);
router.delete('/:id', protect, admin, toolSubmissionController.delete);

module.exports = router;
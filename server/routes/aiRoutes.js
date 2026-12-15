const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');

// Public routes
router.get('/', aiController.getAllAI);
router.get('/categories', aiController.getCategories);
router.get('/category/:slug', aiController.getByCategory);
router.get('/search', aiController.searchByTask);
router.get('/:id', aiController.getAIById);
router.get('/slug/:slug', aiController.getAIBySlug);

// Admin routes (protected)
router.post('/', aiController.createAI);
router.put('/:id', aiController.updateAI);
router.delete('/:id', aiController.deleteAI);
router.get('/stats', aiController.getStats);

module.exports = router;
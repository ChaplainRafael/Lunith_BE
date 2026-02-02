const express = require('express');
const router = express.Router();
const stepController = require('../controllers/stepController');
const authMiddleware = require('../middleware/authMiddleware');
const requireRole = require('../middleware/requireRole');

router.post('/', authMiddleware, stepController.createStep);

router.get('/project/:projectId', authMiddleware, stepController.getStepsByProject);

router.get('/:id',authMiddleware,stepController.getOneStep);

router.put('/:id', authMiddleware, stepController.updateStep);

router.delete('/:id', authMiddleware, stepController.deleteStep);

module.exports = router;

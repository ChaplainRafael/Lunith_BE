const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const commentController = require('../controllers/commentControllers');

router.post('/', authMiddleware, commentController.createComment);
router.get('/:taskId', authMiddleware, commentController.getCommentsByTask);
router.delete('/:commentId',authMiddleware,commentController.deleteComment);

module.exports = router;
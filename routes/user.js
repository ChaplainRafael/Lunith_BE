const express = require('express');
const router = express.Router();
const {updateUserRole} = require('../controllers/roleUpdaterController');
const authMiddleware = require('../middleware/authMiddleware');
const requireRole = require('../middleware/requireRole');

router.patch('/:id/role',authMiddleware,requireRole("admin"),updateUserRole);

module.exports = router;

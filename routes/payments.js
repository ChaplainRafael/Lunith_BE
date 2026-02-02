const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const paymentControllers = require('../controllers/paymentControllers');

router.post('/', authMiddleware, paymentControllers.createPayments);
router.get('/', authMiddleware, paymentControllers.getPayments);
router.put('/:id', authMiddleware, paymentControllers.updatePayment);
router.delete('/:id', authMiddleware, paymentControllers.removePayment);

module.exports = router;
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const clientController = require('../controllers/clientController');

router.get('/',authMiddleware,clientController.getAllUserClients);
router.get('/:id',authMiddleware,clientController.getClientById);
router.get('/:id/projects',authMiddleware,clientController.getClientProjects);
router.post('/',authMiddleware,clientController.createClient);
router.put('/:id',authMiddleware,clientController.updateClient);
router.delete('/:id',authMiddleware,clientController.deleteClient);

module.exports = router;
